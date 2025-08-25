import { createContext } from "react";

const UserContext = createContext({
	loggedInUser: "Anonymous"
})

export default UserContext