// contracts/Reward.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/utils/Strings.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract Reward is ERC721URIStorage, Ownable(msg.sender) {
    uint256 private _tokenIds;
    string private _uriBase;

    error InvalidPlace(uint256 place);
    error EmptyURIBase();

    event RewardClaimed(address indexed recipient, uint256 indexed tokenId, uint256 place);
    event URIBaseUpdated(string newURIBase);

    struct TokenInfo {
        uint256 tokenId;
        address owner;
        string tokenURI;
    }

    constructor(string memory uriBase_) ERC721("Reward", "RWD") {
        if (bytes(uriBase_).length == 0) revert EmptyURIBase();
        _uriBase = uriBase_;
        _tokenIds = 0;
    }

    function setURIBase(string memory uriBase_) public onlyOwner {
        if (bytes(uriBase_).length == 0) revert EmptyURIBase();
        _uriBase = uriBase_;
        emit URIBaseUpdated(uriBase_);
    }

    function getURIBase() public view returns (string memory) {
        return _uriBase;
    }

    function getTokenIds() public view returns (uint256) {
        return _tokenIds;
    }

    function totalSupply() public view returns (uint256) {
        return _tokenIds;
    }

    function getTokenURI(uint256 place) public view returns (string memory) {
        return string.concat(_uriBase, "/place-", Strings.toString(place), ".json");
    }

    function claim(uint256 place) public returns (uint256) {
        if (place == 0 || place > 3) revert InvalidPlace(place);
        
        ++_tokenIds;
        _mint(msg.sender, _tokenIds);
        _setTokenURI(_tokenIds, getTokenURI(place));

        emit RewardClaimed(msg.sender, _tokenIds, place);
        return _tokenIds;
    }

    function listRewardsByOwner(address owner) public view returns (TokenInfo[] memory) {
        uint256 balance = balanceOf(owner);
        TokenInfo[] memory tokens = new TokenInfo[](balance);
        uint256 index = 0;
        
        for (uint256 tokenId = 1; tokenId <= _tokenIds; tokenId++) {
            if (_ownerOf(tokenId) == owner) {
                tokens[index] = TokenInfo({
                    tokenId: tokenId,
                    owner: owner,
                    tokenURI: tokenURI(tokenId)
                });
                index++;
            }
        }
        
        return tokens;
    }

    function listAllRewards() public view returns (TokenInfo[] memory) {
        TokenInfo[] memory tokens = new TokenInfo[](_tokenIds);
        
        for (uint256 tokenId = 1; tokenId <= _tokenIds; tokenId++) {
            address tokenOwner = _ownerOf(tokenId);
            tokens[tokenId - 1] = TokenInfo({
                tokenId: tokenId,
                owner: tokenOwner,
                tokenURI: tokenURI(tokenId)
            });
        }
        
        return tokens;
    }
}