import * as React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { Cards as cardItems } from "./card-information";

export function Cards() {
  // lấy tối đa 12 phần tử và hiển thị theo lưới 3 cột x 4 hàng
  const itemsToShow = cardItems.slice(0, 12);

  return (
    <div className="grid grid-cols-3 gap-6">
      {itemsToShow.map((item, idx) => (
        <div key={`${item.lesson}-${idx}`} className="col-span-1 h-20">
          
        </div>
      ))}
    </div>
  );
}

export default Cards;
