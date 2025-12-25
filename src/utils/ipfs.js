const PINATA_API_KEY = process.env.NEXT_PUBLIC_PINATA_API_KEY;
const PINATA_SECRET_KEY = process.env.NEXT_PUBLIC_PINATA_SECRET_KEY;

export const uploadToIPFS = async (data) => {
    try {
        const formData = new FormData();
        
        // Create a blob from the data
        const blob = new Blob([data], { type: 'application/json' });
        formData.append('file', blob, 'metadata.json');
        
        const metadata = JSON.stringify({
            name: 'Carbon Credit Metadata',
            keyvalues: {
                type: 'carbon-credit',
                timestamp: Date.now()
            }
        });
        formData.append('pinataMetadata', metadata);
        
        const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
            method: 'POST',
            headers: {
                'pinata_api_key': PINATA_API_KEY,
                'pinata_secret_api_key': PINATA_SECRET_KEY,
            },
            body: formData
        });
        
        const result = await response.json();
        console.log('IPFS upload result:', result);
        
        if (result.IpfsHash) {
            return result.IpfsHash;
        } else {
            throw new Error('Failed to upload to IPFS');
        }
    } catch (error) {
        console.error('IPFS upload error:', error);
        // Return a dummy hash for testing
        return "QmTestHash123456789";
    }
};
