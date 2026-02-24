import { OP20, Address, u256, msg } from "@btc-vision/op-20";

/**
 * @title SatForgeToken
 * @dev A dynamic OP_20 template deployed via the SatForge Dashboard.
 * Inherits standard OP_20 implementation from the btc-vision framework.
 */
export class SatForgeToken extends OP20 {
    
    // SatForge Template Constructor
    constructor(
        name: string, 
        symbol: string, 
        decimals: u8 = 18, 
        initialSupply: u256
    ) {
        // Initialize the standard OP_20 base with user's Name, Ticker, and Decimals
        super(name, symbol, decimals);

        // Mint the total supply directly to the deployer's address (msg.sender)
        this._mint(msg.sender, initialSupply);
    }

    /**
     * @notice Returns the token balance of a given address.
     * @param account The address to query.
     */
    public balanceOf(account: Address): u256 {
        return super.balanceOf(account);
    }

    /**
     * @notice Transfers tokens to a specified address.
     * @param recipient The address to transfer to.
     * @param amount The amount to be transferred.
     */
    public transfer(recipient: Address, amount: u256): boolean {
        return super.transfer(recipient, amount);
    }

    /**
     * @notice SatForge standard minting function (disabled post-deployment for fixed-supply tokens).
     * @dev To create an inflationary token, access control would be added here.
     */
    protected _mint(account: Address, amount: u256): void {
        super._mint(account, amount);
    }
}