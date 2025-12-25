import { ethers } from 'ethers';

// Contract Configuration
export const CONTRACT_ADDRESS = "0xea96BB1fbb0814bf2Fa12Dcb8974D303DbbF280b";

// Complete ABI from your BlueCarbonRegistryEnhanced contract
export const CONTRACT_ABI = [
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "v",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "ipfsHash",
				"type": "string"
			}
		],
		"name": "addVerifier",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "projectId",
				"type": "uint256"
			},
			{
				"internalType": "uint32",
				"name": "creditAmount",
				"type": "uint32"
			},
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"name": "approveAndIssueCredits",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "balance",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "needed",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "ERC1155InsufficientBalance",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "approver",
				"type": "address"
			}
		],
		"name": "ERC1155InvalidApprover",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "idsLength",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "valuesLength",
				"type": "uint256"
			}
		],
		"name": "ERC1155InvalidArrayLength",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			}
		],
		"name": "ERC1155InvalidOperator",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "receiver",
				"type": "address"
			}
		],
		"name": "ERC1155InvalidReceiver",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			}
		],
		"name": "ERC1155InvalidSender",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "ERC1155MissingApprovalForAll",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			}
		],
		"name": "issue",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "OwnableInvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "OwnableUnauthorizedAccount",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "operator",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "approved",
				"type": "bool"
			}
		],
		"name": "ApprovalForAll",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "bytes32",
				"name": "projectId",
				"type": "bytes32"
			}
		],
		"name": "EvidenceAdd",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint32",
				"name": "amount",
				"type": "uint32"
			}
		],
		"name": "Issued",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "ProjectReg",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "projectId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "state",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "coordinates",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "ipfsHash",
				"type": "string"
			}
		],
		"name": "ProjectSubmitted",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			},
			{
				"internalType": "string",
				"name": "meta",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "geo",
				"type": "string"
			},
			{
				"internalType": "uint32",
				"name": "area",
				"type": "uint32"
			}
		],
		"name": "registerProject",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint8",
				"name": "_role",
				"type": "uint8"
			},
			{
				"internalType": "string",
				"name": "_name",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_ipfsHash",
				"type": "string"
			}
		],
		"name": "registerUser",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "renounceOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "v",
				"type": "address"
			}
		],
		"name": "requestVerification",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"internalType": "uint32",
				"name": "amount",
				"type": "uint32"
			}
		],
		"name": "retire",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "by",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint32",
				"name": "amount",
				"type": "uint32"
			}
		],
		"name": "Retired",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256[]",
				"name": "ids",
				"type": "uint256[]"
			},
			{
				"internalType": "uint256[]",
				"name": "values",
				"type": "uint256[]"
			},
			{
				"internalType": "bytes",
				"name": "data",
				"type": "bytes"
			}
		],
		"name": "safeBatchTransferFrom",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			},
			{
				"internalType": "bytes",
				"name": "data",
				"type": "bytes"
			}
		],
		"name": "safeTransferFrom",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "approved",
				"type": "bool"
			}
		],
		"name": "setApprovalForAll",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "a",
				"type": "address"
			},
			{
				"internalType": "uint8",
				"name": "r",
				"type": "uint8"
			},
			{
				"internalType": "bool",
				"name": "v",
				"type": "bool"
			}
		],
		"name": "setRole",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			},
			{
				"internalType": "bytes32",
				"name": "projectId",
				"type": "bytes32"
			},
			{
				"internalType": "string",
				"name": "data",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "mrv",
				"type": "string"
			},
			{
				"internalType": "uint32",
				"name": "co2",
				"type": "uint32"
			}
		],
		"name": "submitEvidence",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_name",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_state",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_coordinates",
				"type": "string"
			},
			{
				"internalType": "uint32",
				"name": "_area",
				"type": "uint32"
			},
			{
				"internalType": "string",
				"name": "_ipfsHash",
				"type": "string"
			}
		],
		"name": "submitProject",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "operator",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256[]",
				"name": "ids",
				"type": "uint256[]"
			},
			{
				"indexed": false,
				"internalType": "uint256[]",
				"name": "values",
				"type": "uint256[]"
			}
		],
		"name": "TransferBatch",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "operator",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "value",
				"type": "uint256"
			}
		],
		"name": "TransferSingle",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "string",
				"name": "value",
				"type": "string"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			}
		],
		"name": "URI",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint8",
				"name": "role",
				"type": "uint8"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "ipfsHash",
				"type": "string"
			}
		],
		"name": "UserReg",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "approved",
				"type": "bool"
			}
		],
		"name": "Verified",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			},
			{
				"internalType": "bool",
				"name": "approved",
				"type": "bool"
			}
		],
		"name": "verify",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "verifier",
				"type": "address"
			}
		],
		"name": "VerifyReq",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			}
		],
		"name": "balanceOf",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address[]",
				"name": "accounts",
				"type": "address[]"
			},
			{
				"internalType": "uint256[]",
				"name": "ids",
				"type": "uint256[]"
			}
		],
		"name": "balanceOfBatch",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "evidences",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "projectId",
				"type": "bytes32"
			},
			{
				"internalType": "string",
				"name": "data",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "mrv",
				"type": "string"
			},
			{
				"internalType": "uint32",
				"name": "co2",
				"type": "uint32"
			},
			{
				"internalType": "address",
				"name": "verifier",
				"type": "address"
			},
			{
				"internalType": "uint8",
				"name": "status",
				"type": "uint8"
			},
			{
				"internalType": "bool",
				"name": "minted",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "exists",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getAllProjects",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			}
		],
		"name": "getEvidence",
		"outputs": [
			{
				"components": [
					{
						"internalType": "bytes32",
						"name": "projectId",
						"type": "bytes32"
					},
					{
						"internalType": "string",
						"name": "data",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "mrv",
						"type": "string"
					},
					{
						"internalType": "uint32",
						"name": "co2",
						"type": "uint32"
					},
					{
						"internalType": "address",
						"name": "verifier",
						"type": "address"
					},
					{
						"internalType": "uint8",
						"name": "status",
						"type": "uint8"
					},
					{
						"internalType": "bool",
						"name": "minted",
						"type": "bool"
					},
					{
						"internalType": "bool",
						"name": "exists",
						"type": "bool"
					}
				],
				"internalType": "struct BlueCarbonRegistryEnhanced.Evidence",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			}
		],
		"name": "getProject",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "projectId",
						"type": "uint256"
					},
					{
						"internalType": "address",
						"name": "owner",
						"type": "address"
					},
					{
						"internalType": "string",
						"name": "meta",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "geo",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "name",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "state",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "district",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "coordinates",
						"type": "string"
					},
					{
						"internalType": "uint32",
						"name": "area",
						"type": "uint32"
					},
					{
						"internalType": "uint32",
						"name": "estimatedCredits",
						"type": "uint32"
					},
					{
						"internalType": "uint8",
						"name": "status",
						"type": "uint8"
					},
					{
						"internalType": "uint256",
						"name": "submissionTime",
						"type": "uint256"
					},
					{
						"internalType": "bool",
						"name": "exists",
						"type": "bool"
					}
				],
				"internalType": "struct BlueCarbonRegistryEnhanced.Project",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "projectId",
				"type": "uint256"
			}
		],
		"name": "getProjectById",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "projectId",
						"type": "uint256"
					},
					{
						"internalType": "address",
						"name": "owner",
						"type": "address"
					},
					{
						"internalType": "string",
						"name": "meta",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "geo",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "name",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "state",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "district",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "coordinates",
						"type": "string"
					},
					{
						"internalType": "uint32",
						"name": "area",
						"type": "uint32"
					},
					{
						"internalType": "uint32",
						"name": "estimatedCredits",
						"type": "uint32"
					},
					{
						"internalType": "uint8",
						"name": "status",
						"type": "uint8"
					},
					{
						"internalType": "uint256",
						"name": "submissionTime",
						"type": "uint256"
					},
					{
						"internalType": "bool",
						"name": "exists",
						"type": "bool"
					}
				],
				"internalType": "struct BlueCarbonRegistryEnhanced.Project",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint8",
				"name": "status",
				"type": "uint8"
			}
		],
		"name": "getProjectsByStatus",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getStats",
		"outputs": [
			{
				"internalType": "uint32",
				"name": "",
				"type": "uint32"
			},
			{
				"internalType": "uint32",
				"name": "",
				"type": "uint32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "id",
				"type": "bytes32"
			}
		],
		"name": "getToken",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "u",
				"type": "address"
			}
		],
		"name": "getUserName",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "u",
				"type": "address"
			}
		],
		"name": "getUserProfileHash",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "getUserProjects",
		"outputs": [
			{
				"internalType": "uint256[]",
				"name": "",
				"type": "uint256[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "u",
				"type": "address"
			}
		],
		"name": "getUserRole",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			}
		],
		"name": "isApprovedForAll",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "issuers",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "u",
				"type": "address"
			}
		],
		"name": "isUserRegistered",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "nextProjectId",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "ngos",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "orgNames",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "profileHashes",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "projects",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "projectId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "meta",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "geo",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "state",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "district",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "coordinates",
				"type": "string"
			},
			{
				"internalType": "uint32",
				"name": "area",
				"type": "uint32"
			},
			{
				"internalType": "uint32",
				"name": "estimatedCredits",
				"type": "uint32"
			},
			{
				"internalType": "uint8",
				"name": "status",
				"type": "uint8"
			},
			{
				"internalType": "uint256",
				"name": "submissionTime",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "exists",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "projectsById",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "projectId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "meta",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "geo",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "state",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "district",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "coordinates",
				"type": "string"
			},
			{
				"internalType": "uint32",
				"name": "area",
				"type": "uint32"
			},
			{
				"internalType": "uint32",
				"name": "estimatedCredits",
				"type": "uint32"
			},
			{
				"internalType": "uint8",
				"name": "status",
				"type": "uint8"
			},
			{
				"internalType": "uint256",
				"name": "submissionTime",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "exists",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "requests",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "roles",
		"outputs": [
			{
				"internalType": "uint8",
				"name": "",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes4",
				"name": "interfaceId",
				"type": "bytes4"
			}
		],
		"name": "supportsInterface",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "tokens",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalEvidences",
		"outputs": [
			{
				"internalType": "uint32",
				"name": "",
				"type": "uint32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalProjects",
		"outputs": [
			{
				"internalType": "uint32",
				"name": "",
				"type": "uint32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "uri",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "usedGeo",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "userProjectIds",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "verifiers",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

// Role mappings (matches your contract)
export const USER_ROLES = {
  0: 'Unregistered',
  1: 'NGO',
  2: 'Community Organization',
  3: 'Panchayat', 
  4: 'Verifier',
  5: 'NCCR Admin'
};

// Project status mappings
export const PROJECT_STATUS = {
  0: 'Pending',
  1: 'Under Review',
  2: 'Verified',
  3: 'Credits Issued'
};

// Evidence status mappings
export const EVIDENCE_STATUS = {
  0: 'Pending',
  1: 'Approved',
  2: 'Rejected'
};

// ============================================
// CORE CONTRACT FUNCTIONS
// ============================================

/**
 * Get provider (read-only access)
 */
const getProvider = () => {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('MetaMask not installed');
  }
  return new ethers.BrowserProvider(window.ethereum);
};

/**
 * Get signer (for transactions)
 */
const getSigner = async () => {
  const provider = getProvider();
  return await provider.getSigner();
};

/**
 * Get contract instance for reading (no gas costs)
 */
export const getReadContract = async () => {
  try {
    const provider = getProvider();
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
  } catch (error) {
    console.error('Error getting read contract:', error);
    throw error;
  }
};

/**
 * Get contract instance for writing (transactions that cost gas)
 */
export const getWriteContract = async () => {
  try {
    const signer = await getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  } catch (error) {
    console.error('Error getting write contract:', error);
    throw error;
  }
};

// ============================================
// WALLET FUNCTIONS
// ============================================

/**
 * Get current connected account
 */
export const getCurrentAccount = async () => {
  try {
    if (typeof window === 'undefined' || !window.ethereum) return null;
    
    const accounts = await window.ethereum.request({ 
      method: 'eth_accounts' 
    });
    
    return accounts[0] ? ethers.getAddress(accounts[0]) : null;
  } catch (error) {
    console.error('Error getting account:', error);
    return null;
  }
};

/**
 * Connect wallet (request account access)
 */
export const connectWallet = async () => {
  try {
    if (typeof window === 'undefined' || !window.ethereum) {
      throw new Error('MetaMask not installed');
    }
    
    const accounts = await window.ethereum.request({ 
      method: 'eth_requestAccounts' 
    });
    
    return accounts[0] ? ethers.getAddress(accounts[0]) : null;
  } catch (error) {
    console.error('Error connecting wallet:', error);
    throw error;
  }
};

/**
 * Check if on Sepolia testnet
 */
export const isOnSepolia = async () => {
  try {
    if (typeof window === 'undefined' || !window.ethereum) return false;
    
    const chainId = await window.ethereum.request({ 
      method: 'eth_chainId' 
    });
    
    return chainId === '0xaa36a7'; // Sepolia chainId
  } catch (error) {
    console.error('Error checking network:', error);
    return false;
  }
};

/**
 * Switch to Sepolia testnet
 */
export const switchToSepolia = async () => {
  try {
    if (typeof window === 'undefined' || !window.ethereum) {
      throw new Error('MetaMask not installed');
    }

    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: '0xaa36a7' }]
    });
    
    return true;
  } catch (error) {
    // If network doesn't exist, add it
    if (error.code === 4902) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: '0xaa36a7',
            chainName: 'Sepolia Testnet',
            rpcUrls: ['https://sepolia.infura.io/v3/'],
            blockExplorerUrls: ['https://sepolia.etherscan.io'],
            nativeCurrency: {
              name: 'Sepolia ETH',
              symbol: 'ETH',
              decimals: 18
            }
          }]
        });
        return true;
      } catch (addError) {
        console.error('Error adding Sepolia network:', addError);
        throw addError;
      }
    } else {
      console.error('Error switching to Sepolia:', error);
      throw error;
    }
  }
};

// ============================================
// USER FUNCTIONS
// ============================================

/**
 * Get complete user information
 */
export const getUserInfo = async (address) => {
  try {
    const contract = await getReadContract();
    const checksumAddress = ethers.getAddress(address);
    
    const [role, name, profileHash, isRegistered] = await Promise.all([
      contract.getUserRole(checksumAddress),
      contract.getUserName(checksumAddress),
      contract.getUserProfileHash(checksumAddress),
      contract.isUserRegistered(checksumAddress)
    ]);
    
    return {
      address: checksumAddress,
      role: Number(role),
      roleName: USER_ROLES[Number(role)],
      name: name || '',
      profileHash: profileHash || '',
      isRegistered
    };
  } catch (error) {
    console.error('Error getting user info:', error);
    throw error;
  }
};

/**
 * Register user (roles 1-3 only: NGO, Community, Panchayat)
 * Note: Verifiers (role 4) must be added by admin using addVerifier()
 */
export const registerUser = async (role, name, ipfsHash) => {
  try {
    // Validate role
    if (role < 1 || role > 3) {
      throw new Error('Invalid role. Only roles 1-3 can self-register.');
    }
    
    const contract = await getWriteContract();
    
    // Estimate gas first
    console.log('Estimating gas for registerUser...');
    const gasEstimate = await contract.registerUser.estimateGas(
      role, 
      name, 
      ipfsHash
    );
    
    console.log('Gas estimate:', gasEstimate.toString());
    
    // Send transaction with buffer
    const tx = await contract.registerUser(
      role, 
      name, 
      ipfsHash,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.3) // 30% buffer
      }
    );
    
    console.log('Transaction sent:', tx.hash);
    const receipt = await tx.wait();
    console.log('Transaction confirmed:', receipt.blockNumber);
    
    return receipt;
  } catch (error) {
    console.error('Error registering user:', error);
    
    // Parse common errors
    if (error.message.includes('Already registered')) {
      throw new Error('This wallet is already registered');
    } else if (error.message.includes('Invalid role')) {
      throw new Error('Invalid role selected');
    } else if (error.message.includes('Name required')) {
      throw new Error('Organization name is required');
    } else if (error.message.includes('IPFS hash required')) {
      throw new Error('Profile data is required');
    }
    
    throw error;
  }
};

/**
 * Add verifier (admin only)
 */
export const addVerifier = async (verifierAddress, name, ipfsHash) => {
  try {
    const contract = await getWriteContract();
    const checksumAddress = ethers.getAddress(verifierAddress);
    
    // Estimate gas
    const gasEstimate = await contract.addVerifier.estimateGas(
      checksumAddress,
      name,
      ipfsHash
    );
    
    const tx = await contract.addVerifier(
      checksumAddress,
      name,
      ipfsHash,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.3)
      }
    );
    
    console.log('Adding verifier, tx:', tx.hash);
    const receipt = await tx.wait();
    console.log('Verifier added:', receipt.blockNumber);
    
    return receipt;
  } catch (error) {
    console.error('Error adding verifier:', error);
    throw error;
  }
};

// ============================================
// PROJECT FUNCTIONS
// ============================================

/**
 * Submit project (new enhanced version)
 */
export const submitProject = async (name, state, coordinates, area, ipfsHash) => {
  try {
    const contract = await getWriteContract();
    
    const gasEstimate = await contract.submitProject.estimateGas(
      name,
      state,
      coordinates,
      area,
      ipfsHash
    );
    
    const tx = await contract.submitProject(
      name,
      state,
      coordinates,
      area,
      ipfsHash,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.3)
      }
    );
    
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error('Error submitting project:', error);
    throw error;
  }
};

/**
 * Register project (legacy support)
 */
export const registerProject = async (id, meta, geo, area) => {
  try {
    const contract = await getWriteContract();
    
    const gasEstimate = await contract.registerProject.estimateGas(
      id, 
      meta, 
      geo, 
      area
    );
    
    const tx = await contract.registerProject(
      id, 
      meta, 
      geo, 
      area,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.3)
      }
    );
    
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error('Error registering project:', error);
    throw error;
  }
};

/**
 * Get project by bytes32 ID
 */
export const getProject = async (id) => {
  try {
    const contract = await getReadContract();
    const project = await contract.getProject(id);
    
    return {
      projectId: Number(project.projectId),
      owner: project.owner,
      meta: project.meta,
      geo: project.geo,
      name: project.name,
      state: project.state,
      district: project.district,
      coordinates: project.coordinates,
      area: Number(project.area),
      estimatedCredits: Number(project.estimatedCredits),
      status: Number(project.status),
      statusName: PROJECT_STATUS[Number(project.status)],
      submissionTime: Number(project.submissionTime),
      exists: project.exists
    };
  } catch (error) {
    console.error('Error getting project:', error);
    throw error;
  }
};

/**
 * Get project by numeric ID
 */
export const getProjectById = async (projectId) => {
  try {
    const contract = await getReadContract();
    const project = await contract.getProjectById(projectId);
    
    return {
      projectId: Number(project.projectId),
      owner: project.owner,
      meta: project.meta,
      geo: project.geo,
      name: project.name,
      state: project.state,
      district: project.district,
      coordinates: project.coordinates,
      area: Number(project.area),
      estimatedCredits: Number(project.estimatedCredits),
      status: Number(project.status),
      statusName: PROJECT_STATUS[Number(project.status)],
      submissionTime: Number(project.submissionTime),
      exists: project.exists
    };
  } catch (error) {
    console.error('Error getting project by ID:', error);
    throw error;
  }
};

/**
 * Get all projects
 */
export const getAllProjects = async () => {
  try {
    const contract = await getReadContract();
    const projectIds = await contract.getAllProjects();
    return projectIds.map(id => Number(id));
  } catch (error) {
    console.error('Error getting all projects:', error);
    throw error;
  }
};

/**
 * Get projects by status
 */
export const getProjectsByStatus = async (status) => {
  try {
    const contract = await getReadContract();
    const projectIds = await contract.getProjectsByStatus(status);
    return projectIds.map(id => Number(id));
  } catch (error) {
    console.error('Error getting projects by status:', error);
    throw error;
  }
};

/**
 * Get user's projects
 */
export const getUserProjects = async (address) => {
  try {
    const contract = await getReadContract();
    const checksumAddress = ethers.getAddress(address);
    const projectIds = await contract.getUserProjects(checksumAddress);
    return projectIds.map(id => Number(id));
  } catch (error) {
    console.error('Error getting user projects:', error);
    throw error;
  }
};

// ============================================
// EVIDENCE FUNCTIONS
// ============================================

/**
 * Submit evidence
 */
export const submitEvidence = async (id, projectId, data, mrv, co2) => {
  try {
    const contract = await getWriteContract();
    
    const gasEstimate = await contract.submitEvidence.estimateGas(
      id, 
      projectId, 
      data, 
      mrv, 
      co2
    );
    
    const tx = await contract.submitEvidence(
      id, 
      projectId, 
      data, 
      mrv, 
      co2,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.3)
      }
    );
    
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error('Error submitting evidence:', error);
    throw error;
  }
};

/**
 * Get evidence by ID
 */
export const getEvidence = async (id) => {
  try {
    const contract = await getReadContract();
    const evidence = await contract.getEvidence(id);
    
    return {
      projectId: evidence.projectId,
      data: evidence.data,
      mrv: evidence.mrv,
      co2: Number(evidence.co2),
      verifier: evidence.verifier,
      status: Number(evidence.status),
      statusName: EVIDENCE_STATUS[Number(evidence.status)],
      minted: evidence.minted,
      exists: evidence.exists
    };
  } catch (error) {
    console.error('Error getting evidence:', error);
    throw error;
  }
};

/**
 * Request verification
 */
export const requestVerification = async (evidenceId, verifierAddress) => {
  try {
    const contract = await getWriteContract();
    const checksumAddress = ethers.getAddress(verifierAddress);
    
    const gasEstimate = await contract.requestVerification.estimateGas(
      evidenceId,
      checksumAddress
    );
    
    const tx = await contract.requestVerification(
      evidenceId,
      checksumAddress,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.3)
      }
    );
    
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error('Error requesting verification:', error);
    throw error;
  }
};

/**
 * Verify evidence (verifier only)
 */
export const verifyEvidence = async (evidenceId, approved) => {
  try {
    const contract = await getWriteContract();
    
    const gasEstimate = await contract.verify.estimateGas(
      evidenceId,
      approved
    );
    
    const tx = await contract.verify(
      evidenceId,
      approved,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.3)
      }
    );
    
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error('Error verifying evidence:', error);
    throw error;
  }
};

/**
 * Issue credits (issuer only)
 */
export const issueCredits = async (evidenceId) => {
  try {
    const contract = await getWriteContract();
    
    const gasEstimate = await contract.issue.estimateGas(evidenceId);
    
    const tx = await contract.issue(
      evidenceId,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.3)
      }
    );
    
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error('Error issuing credits:', error);
    throw error;
  }
};

/**
 * Approve and issue credits (combined operation)
 */
export const approveAndIssueCredits = async (projectId, creditAmount, metadataHash) => {
  try {
    const contract = await getWriteContract();
    
    const gasEstimate = await contract.approveAndIssueCredits.estimateGas(
      projectId,
      creditAmount,
      metadataHash
    );
    
    const tx = await contract.approveAndIssueCredits(
      projectId,
      creditAmount,
      metadataHash,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.3)
      }
    );
    
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error('Error approving and issuing credits:', error);
    throw error;
  }
};

// ============================================
// TOKEN FUNCTIONS
// ============================================

/**
 * Get token balance
 */
export const getTokenBalance = async (address, tokenId) => {
  try {
    const contract = await getReadContract();
    const checksumAddress = ethers.getAddress(address);
    const balance = await contract.balanceOf(checksumAddress, tokenId);
    return Number(balance);
  } catch (error) {
    console.error('Error getting token balance:', error);
    throw error;
  }
};

/**
 * Retire credits
 */
export const retireCredits = async (tokenId, amount) => {
  try {
    const contract = await getWriteContract();
    
    const gasEstimate = await contract.retire.estimateGas(tokenId, amount);
    
    const tx = await contract.retire(
      tokenId,
      amount,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.3)
      }
    );
    
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error('Error retiring credits:', error);
    throw error;
  }
};

/**
 * Get token ID for evidence
 */
export const getTokenId = async (evidenceId) => {
  try {
    const contract = await getReadContract();
    const tokenId = await contract.getToken(evidenceId);
    return Number(tokenId);
  } catch (error) {
    console.error('Error getting token ID:', error);
    throw error;
  }
};

// ============================================
// STATS FUNCTIONS
// ============================================

/**
 * Get contract statistics
 */
export const getContractStats = async () => {
  try {
    const contract = await getReadContract();
    const [totalProjects, totalEvidences] = await contract.getStats();
    
    return {
      totalProjects: Number(totalProjects),
      totalEvidences: Number(totalEvidences)
    };
  } catch (error) {
    console.error('Error getting contract stats:', error);
    throw error;
  }
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format address for display
 */
export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

/**
 * Format timestamp to date
 */
export const formatTimestamp = (timestamp) => {
  if (!timestamp) return '';
  return new Date(Number(timestamp) * 1000).toLocaleDateString();
};

/**
 * Create bytes32 ID from string
 */
export const createBytes32Id = (str) => {
  return ethers.id(str);
};

/**
 * Validate Ethereum address
 */
export const isValidAddress = (address) => {
  try {
    ethers.getAddress(address);
    return true;
  } catch {
    return false;
  }
};