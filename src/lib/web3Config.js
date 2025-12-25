import { createConfig, http } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';

export const config = createConfig({
  chains: [sepolia],
  connectors: [injected()],
  transports: {
    [sepolia.id]: http(),
  },
});

// Your deployed contract details
export const CONTRACT_ADDRESS = "0xd32a9Fb3a25A1113f9D2aB57b3072E7457cB3ba8";

export const CONTRACT_ABI = [
  {
    "inputs": [
      {"internalType": "uint8", "name": "_role", "type": "uint8"},
      {"internalType": "string", "name": "_name", "type": "string"}
    ],
    "name": "registerUser",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "u", "type": "address"}
    ],
    "name": "getUserRole",
    "outputs": [
      {"internalType": "uint8", "name": "", "type": "uint8"}
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "u", "type": "address"}
    ],
    "name": "getUserName",
    "outputs": [
      {"internalType": "string", "name": "", "type": "string"}
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

// Role mappings
export const ROLES = {
  0: 'Unregistered',
  1: 'NGO',
  2: 'Community', 
  3: 'Panchayat',
  4: 'Verifier',
  5: 'NCCR'
};
