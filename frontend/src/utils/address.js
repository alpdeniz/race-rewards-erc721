export function shortAddress(address, symbolAmount = 3) {
  console.log("shortAddress", address)
  return `${address.substring(0, symbolAmount)}...${address.substring(address.length - symbolAmount)}`
}