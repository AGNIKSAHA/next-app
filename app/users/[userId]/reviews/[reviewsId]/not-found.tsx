"use client";
import { usePathname } from "next/navigation";
export default function Notfound() {
  const pathname=usePathname();
  const userId=pathname.split("/")[2];
  const reviewsId=pathname.split("/")[4];
  return (
    <div>review {reviewsId} not found for {userId}</div>
  )
}
