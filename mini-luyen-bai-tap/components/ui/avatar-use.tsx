import { Avatar, AvatarFallback, AvatarImage } from "./avatar"
export function Avatars() {
    return ( 
        <>
            <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
        </>
    )
}
export default Avatars