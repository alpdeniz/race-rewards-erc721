# Race Runner Reward NFT

A basic NFT project that allow gamification of joyful competitions among family and friends.

## Preparation
```shell
npm i
cd frontend && npm i
cd ..
```

## Running
```shell
npx hardhat test
# start your node
npx hardhat node
# switch terminal
# deploy Reward contract
npx hardhat ignition deploy ./ignition/modules/Reward.ts --network localhost
# Run the frontend
cd frontend && npm run dev
```
