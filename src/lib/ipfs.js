// Direct Pinata API integration (no SDK issues)

// Upload user profile to IPFS using Pinata REST API
export const uploadUserProfile = async (profileData, files = []) => {
  try {
    console.log('📤 Uploading profile to IPFS via Pinata REST API...');
    
    // Prepare profile data
    const profile = {
      ...profileData,
      uploadedAt: new Date().toISOString(),
      version: '1.0',
      attachedFiles: []
    };
    
    // Use Pinata REST API directly
    const response = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.NEXT_PUBLIC_PINATA_JWT}`,
        'pinata_api_key': process.env.NEXT_PUBLIC_PINATA_API_KEY || '',
        'pinata_secret_api_key': process.env.NEXT_PUBLIC_PINATA_SECRET_KEY || ''
      },
      body: JSON.stringify({
        pinataContent: profile,
        pinataMetadata: {
          name: `${profileData.organizationName}_profile_${Date.now()}`,
          keyvalues: {
            organization: profileData.organizationName,
            type: profileData.organizationType,
            timestamp: new Date().toISOString()
          }
        },
        pinataOptions: {
          cidVersion: 0
        }
      })
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Pinata API Error:', response.status, errorText);
      throw new Error(`Pinata API error: ${response.status} - ${errorText}`);
    }
    
    const result = await response.json();
    console.log('✅ Profile uploaded to IPFS:', result.IpfsHash);
    
    return {
      ipfsHash: result.IpfsHash,
      url: `https://gateway.pinata.cloud/ipfs/${result.IpfsHash}`,
      profile
    };
    
  } catch (error) {
    console.error('❌ IPFS upload failed:', error);
    throw new Error('Failed to upload profile to IPFS: ' + error.message);
  }
};

// Retrieve user profile from IPFS
export const getUserProfile = async (ipfsHash) => {
  try {
    console.log('📥 Fetching profile from IPFS:', ipfsHash);
    
    const response = await fetch(`https://gateway.pinata.cloud/ipfs/${ipfsHash}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const profile = await response.json();
    console.log('✅ Profile fetched from IPFS');
    
    return profile;
    
  } catch (error) {
    console.error('❌ IPFS fetch failed:', error);
    throw new Error('Failed to fetch profile from IPFS: ' + error.message);
  }
};

// Test IPFS connection
export const testIPFSConnection = async () => {
  try {
    const testData = {
      organizationName: 'Test Organization',
      organizationType: 'test',
      contactPerson: 'Test User',
      email: 'test@example.com',
      test: true,
      timestamp: new Date().toISOString(),
      message: 'CarbonSeva IPFS connection test'
    };
    
    const result = await uploadUserProfile(testData);
    console.log('✅ IPFS connection test successful:', result.ipfsHash);
    return result.ipfsHash;
  } catch (error) {
    console.error('❌ IPFS connection test failed:', error);
    throw error;
  }
};
