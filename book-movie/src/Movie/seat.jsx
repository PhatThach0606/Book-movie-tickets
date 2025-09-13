import { useSelector } from "react-redux";
export default function Seat() {
  const listSeat = useSelector((state) => state.TheaterMovie.listSeat);
  console.log(listSeat);
  return (
    <div>
      <div className=" w-10 h-10  border-4 bg-white border-amber-900 rounded-xl text-center font-bold leading-7">
        {/* {data.danhSachGhe.soGhe} */}
      </div>
    </div>
  );
}
