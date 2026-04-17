import { PlusIcon } from "lucide-react";
import ModeToggle from "./ModeToggle";
import WalletBtn from "./WalletBtn";
import { Button } from "../ui/Button";
import Separator from "../ui/Seperator";

export default function Navbar() {
    return (
        <header className="flex items-center justify-between w-full py-2">
            <div>
                <div>
                    <a href="" className="logo">Dev Showcase</a>
                </div>
            </div>

            <div className="flex gap-2 items-center h-full">
                <Button className="flex primary-btn">
                    <PlusIcon size={20} />
                    Add Project
                </Button>

                <Separator orientation="vertical" />

                <WalletBtn />
                
                <ModeToggle />
            </div>
        </header>
    );
}