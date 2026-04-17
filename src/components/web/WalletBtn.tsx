import { Button } from "../ui/Button";

export default function WalletBtn() {
    const walletAddress = "0x71c7656ec7ab88b098defb751b7401b5f6d8976f";

    const truncateWalletAddress = (address: string) => {
        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    }
    console.log("Wallet Address: ", walletAddress);
    return (
        <Button
            intent="outline"
        >
            {walletAddress.length !== 0 ? truncateWalletAddress(walletAddress) : "Connect Wallet"}
        </Button>
    )
}