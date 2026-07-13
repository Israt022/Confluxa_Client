import ProfileCard from "@/component/dashboard/ProfileCard"
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const OrganizerPage = async() => {
  const session = await auth.api.getSession({
            headers : await headers()
        })
        const user = session?.user;
        // console.log(user);
    
      return <ProfileCard user={user} />;
}

export default OrganizerPage
