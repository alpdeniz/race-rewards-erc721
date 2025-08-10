const { createPublicClient, http } = require('viem');
const { hardhat } = require('viem/chains');
const fs = require('fs');
const path = require('path');

// Contract configuration
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const ABI = JSON.parse(fs.readFileSync(path.join(__dirname, '../frontend/src/assets/abis/token.json'), 'utf8'));

// Create the client
const client = createPublicClient({
  chain: hardhat,
  transport: http('http://localhost:8545')
});

async function getAllRewards() {
    console.log('Getting All Rewards via Viem');
    try {
        // Get total supply first
        const totalSupply = await client.readContract({
            address: CONTRACT_ADDRESS,
            abi: ABI,
            functionName: 'totalSupply'
        });
        console.log(`Total Number of tokens: ${totalSupply}`);

        // Get all rewards
        const rewards = await client.readContract({
            address: CONTRACT_ADDRESS,
            abi: ABI,
            functionName: 'listAllRewards'
        });
        
        console.log(`Found ${rewards.length} total rewards:`);
        rewards.forEach((reward, index) => {
            console.log(`  ${index + 1}. Token ID: ${reward.tokenId.toString()}, Owner: ${reward.owner}, URI: ${reward.tokenURI}`);
        });
        return rewards;
    } catch (error) {
        console.error('Error:', error.message);
        return [];
    }
}

async function getRewardsByOwner(ownerAddress) {
    console.log(`Getting Rewards for address: ${ownerAddress}`);
    try {
        const rewards = await client.readContract({
            address: CONTRACT_ADDRESS,
            abi: ABI,
            functionName: 'listRewardsByOwner',
            args: [ownerAddress]
        });
        
        console.log(`Found ${rewards.length} rewards for ${ownerAddress}:`);
        rewards.forEach((reward, index) => {
            console.log(`  ${index + 1}. Token ID: ${reward.tokenId.toString()}, URI: ${reward.tokenURI}`);
        });
        return rewards;
    } catch (error) {
        console.error('Error getting rewards by owner:', error.message);
        return [];
    }
}

// Main execution function
async function main() {
    console.log(`Contract Address: ${CONTRACT_ADDRESS}`);
    
    try {        
        // Get all rewards
        const allRewards = await getAllRewards();
        
        // If rewards exist, get rewards for a single address
        if (allRewards.length > 0) {
            const firstOwner = allRewards[0].owner;
            await getRewardsByOwner(firstOwner);
        }
        
        console.log('Script completed successfully!');
        
    } catch (error) {
        console.error('Error:', error.message);
        console.error('Make sure you have a local Hardhat node running');
    }
}

main()