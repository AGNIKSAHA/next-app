import { Metadata } from "next";
type props={ params: Promise<{ userId: string }>; };

export const generateMetadata=async({params}:props):Promise<Metadata>=>{
  const {userId}=await params;
  return {
    title:`User ${userId}`,
    description:`This is the details page for user ${userId}`,
  };
}

export default async function UserDetails({ params }: props) {
  const userId=(await params).userId;
  return (
    <div>User Details Page for User ID: {userId}</div>
  );
}