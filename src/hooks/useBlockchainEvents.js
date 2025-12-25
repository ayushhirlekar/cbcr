import { useState, useEffect, useCallback } from 'react';
import { getReadContract } from '../lib/blockchain';

export const useBlockchainEvents = () => {
  const [events, setEvents] = useState([]);
  const [projects, setProjects] = useState([]);
  const [verifiers, setVerifiers] = useState([]);
  const [credits, setCredits] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastBlockScanned, setLastBlockScanned] = useState(0);

  // Scan blockchain events from contract deployment to latest block
  const scanEvents = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // Check if we have MetaMask/Web3
      if (typeof window === 'undefined' || !window.ethereum) {
        console.log('No Web3 provider found, using demo data');
        setIsLoading(false);
        return;
      }

      const contract = await getReadContract();
      
      // Check if contract and provider exist
      if (!contract || !contract.provider) {
        console.log('Contract or provider not available, using demo data');
        setIsLoading(false);
        return;
      }

      // Get current block number safely
      const provider = contract.provider;
      let latestBlock;
      try {
        latestBlock = await provider.getBlockNumber();
      } catch (blockError) {
        console.log('Could not get block number:', blockError.message);
        setIsLoading(false);
        return;
      }
      
      // Start from last scanned block or contract deployment
      const fromBlock = lastBlockScanned || 0;
      
      // Scan for all relevant events
      const eventFilter = {
        address: contract.target,
        fromBlock: fromBlock,
        toBlock: latestBlock
      };

      // Get all events (we'll parse specific ones)
      const logs = await provider.getLogs(eventFilter);
      const parsedEvents = [];

      for (const log of logs) {
        try {
          const parsedLog = contract.interface.parseLog(log);
          if (parsedLog) {
            parsedEvents.push({
              ...parsedLog,
              blockNumber: log.blockNumber,
              transactionHash: log.transactionHash,
              timestamp: Date.now()
            });
          }
        } catch (error) {
          console.warn('Could not parse log:', error);
        }
      }

      // Update events state
      setEvents(prev => [...prev, ...parsedEvents]);
      setLastBlockScanned(latestBlock);
      
      // Process events to build data structures
      processEvents(parsedEvents);
      
    } catch (error) {
      console.error('Error scanning blockchain events:', error);
      // Continue with demo data if blockchain fails
    } finally {
      setIsLoading(false);
    }
  }, [lastBlockScanned]);

  // Process events into structured data
  const processEvents = (newEvents) => {
    const projectsMap = new Map();
    const verifiersMap = new Map();
    const creditsMap = new Map();

    newEvents.forEach(event => {
      switch (event.name) {
        case 'UserReg':
          if (event.args.role === 4) { // Verifier role
            verifiersMap.set(event.args.user, {
              address: event.args.user,
              name: event.args.name,
              ipfsHash: event.args.ipfsHash,
              status: 'active'
            });
          }
          break;

        case 'ProjectReg':
          projectsMap.set(event.args.id, {
            id: event.args.id.toString(),
            owner: event.args.owner,
            status: 'submitted',
            blockNumber: event.blockNumber,
            transactionHash: event.transactionHash
          });
          break;

        case 'CreditsIssued':
          creditsMap.set(event.args.tokenId, {
            tokenId: event.args.tokenId.toString(),
            projectId: event.args.projectId?.toString(),
            recipient: event.args.to,
            amount: event.args.amount.toString(),
            status: 'issued'
          });
          break;
      }
    });

    // Update state with processed data
    setProjects(prev => {
      const updated = new Map([...prev.map(p => [p.id, p]), ...projectsMap]);
      return Array.from(updated.values());
    });

    setVerifiers(prev => {
      const updated = new Map([...prev.map(v => [v.address, v]), ...verifiersMap]);
      return Array.from(updated.values());
    });

    setCredits(prev => {
      const updated = new Map([...prev.map(c => [c.tokenId, c]), ...creditsMap]);
      return Array.from(updated.values());
    });
  };

  // Set up real-time event listening (only if Web3 available)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.ethereum) {
      return;
    }

    let eventListeners = [];

    const setupEventListeners = async () => {
      try {
        const contract = await getReadContract();
        if (!contract) return;

        // Listen for new events in real-time
        const userRegListener = contract.on('UserReg', (user, role, name, ipfsHash, event) => {
          const newEvent = {
            name: 'UserReg',
            args: { user, role, name, ipfsHash },
            blockNumber: event.blockNumber,
            transactionHash: event.transactionHash,
            timestamp: Date.now()
          };
          processEvents([newEvent]);
        });

        const projectRegListener = contract.on('ProjectReg', (id, owner, event) => {
          const newEvent = {
            name: 'ProjectReg',
            args: { id, owner },
            blockNumber: event.blockNumber,
            transactionHash: event.transactionHash,
            timestamp: Date.now()
          };
          processEvents([newEvent]);
        });

        eventListeners = [userRegListener, projectRegListener];
      } catch (error) {
        console.error('Error setting up event listeners:', error);
      }
    };

    setupEventListeners();

    // Cleanup listeners
    return () => {
      eventListeners.forEach(listener => {
        if (listener && typeof listener.removeAllListeners === 'function') {
          listener.removeAllListeners();
        }
      });
    };
  }, []);

  // Initial scan on mount
  useEffect(() => {
    scanEvents();
  }, [scanEvents]);

  return {
    events,
    projects,
    verifiers,
    credits,
    isLoading,
    refreshData: scanEvents
  };
};
