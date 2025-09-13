import Seat from "./seat";
import { useSelector } from "react-redux";
export default function Listseat() {
  const RowCol = useSelector((state) => state.TheaterMovie.Listseat);
  console.log(RowCol);

  const renderSeat = () => {
    return <div>{RowCol.indexOf((index) => index)}</div>;
  };
  return (
    <div className="grid grid-cols-6 gap-20">
      <div className=" col-span-4">
        <div className="pb-15  ">
          <h1 className="text-white font-bold text-2xl text-center pb-3 text-shadow-amber-100">
            Màn hình
          </h1>
          <div className=" w-full h-10 bg-amber-200 [clip-path:polygon(10%_0,90%_0,100%_100%,0_100%)] "></div>
        </div>
        <div className="grid grid-cols-13">
          {/* <div className="col-span-1 text-white grid grid-row-12 gap-5 select-none text-center items-center">
            <div className="h-6"></div>
            <div className="text-xl   h-10 font-bold text-yellow-300 text-center">
              A
            </div>
            <div className="text-xl   h-10 font-bold text-yellow-300 text-center">
              B
            </div>
            <div className="text-xl  h-10 font-bold text-yellow-300 text-center">
              C
            </div>
            <div className="text-xl  h-10 font-bold text-yellow-300 text-center">
              D
            </div>
            <div className="text-xl   h-10 font-bold text-yellow-300 text-center">
              E
            </div>
            <div className="text-xl   h-10 font-bold text-yellow-300 text-center">
              F
            </div>
            <div className="text-xl   h-10 font-bold text-yellow-300 text-center">
              G
            </div>
            <div className="text-xl   h-10 font-bold text-yellow-300 text-center">
              H
            </div>
            <div className="text-xl   h-10 font-bold text-yellow-300 text-center">
              K
            </div>
            <div className="text-xl   h-10 font-bold text-yellow-300 text-center">
              I
            </div>
            <div className="text-xl   h-10 font-bold text-yellow-300 text-center">
              J
            </div>
          </div> */}
          {renderSeat()}
          <div className="col-span-11">
            {/* <div className="grid grid-cols-12 gap-5 text-center ">
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                1
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                2
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                3
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                4
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                5
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                6
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                7
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                8
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                9
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                10
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                11
              </div>
              <div className="text-xl  w-10 h-10 font-bold text-yellow-300 ">
                12
              </div>
            </div> */}
            <div className="grid grid-cols-12 gap-5 select-none">
              <Seat />
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-2 mt-5">
        <div className="">
          <h1 className="text-white font-bold text-2xl text-center pb-3 text-shadow-amber-100">
            Danh sách ghế đã chọn
          </h1>
          {/* lựa chọn  */}
          <div className=" grid grid-cols-1 gap-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10  border-4 bg-amber-900 border-amber-900 rounded-xl select-none"></div>
              <span className="text-white font-bold">Ghế đã đặt</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10  border-4 bg-green-500 border-green-500 rounded-xl select-none"></div>
              <span className="text-white font-bold">Ghế đang chọn</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10  border-4 bg-white border-amber-900  rounded-xl select-none"></div>
              <span className="text-white font-bold">Ghế chưa đặt</span>
            </div>
            <div>
              <div className="relative overflow-x-auto">
                <table className="w-full   rtl:text-right  dark:text-gray-400 text-center text-white select-none ">
                  <thead className="text-xl  bg-gray-50 dark:bg-gray-700 dark:text-yellow-400">
                    <tr>
                      <th scope="col" className="px-6 py-3">
                        Số ghế
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Giá
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Hủy
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-2xl">
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                      ></th>
                      <td className="px-6 py-4"></td>
                      <td className="px-6 py-4"></td>
                    </tr>
                  </tbody>
                  <tfoot className="text-xl">
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                      >
                        Tổng tiền:
                      </th>
                      <td className="px-6 py-4"></td>
                      <td className="px-6 py-4"></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <div className="select-none">
              <button
                type="button"
                className="text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-pink-300 dark:focus:ring-pink-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
              >
                Đặt ghế
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
