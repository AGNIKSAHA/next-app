import { notFound } from "next/navigation";

export default async function UserReviewsPage({ params }: { params: Promise<{ userId: string; reviewsId: string}>; }) {
  const {userId,reviewsId}=await params;
  if(parseInt(reviewsId)>1000){
    notFound();
  }
  return (
    <div>review by {reviewsId} of user {userId}</div>
  );
}