
import { Dispatch, SetStateAction, useState } from "react";

import {
    CommandDialog,
    CommandInput,
    CommandItem,
    CommandList,
    CommandGroup,
    CommandEmpty
} from "@/components/ui/command";


interface Props {
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
};

export const DashboardCommand = ({ open, setOpen }: Props) => {

    // const [search, setSearch] = useState("");

    return (
        <CommandDialog open={open} onOpenChange={setOpen}>
            <CommandInput
                placeholder="Find a meeting or agent..."
            // value={search}
            // onValueChange={(value) => setSearch(value)}
            />
            <CommandList>
                {/* <CommandGroup heading="Meetings">
                    <CommandEmpty>
                        <span className="text-muted-foreground text-sm">
                            No meetings found
                        </span>
                    </CommandEmpty>

                </CommandGroup>
                <CommandGroup heading="Agents">
                    <CommandEmpty>
                        <span className="text-muted-foreground text-sm">
                            No agents found
                        </span>
                    </CommandEmpty> */}

                {/* </CommandGroup> */}
                <CommandItem>Test</CommandItem>

            </CommandList>
        </CommandDialog>
    );
};