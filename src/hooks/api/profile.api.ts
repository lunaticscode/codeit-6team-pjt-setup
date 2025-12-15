import { useQuery, useMutation, useInfiniteQuery } from "@tanstack/react-query";
import api from "../../libs/api";

// 사용자가 버튼을 누름
// handleClickButton () { react-query의 기능을 사용 }

// 페이지가 마운트됨
// useEffect( () => { react-query의 기능을 사용 }  , [])

const useGetProfileApi = (profileId: string) => {
  //   const { data, error, status } = useQuery({queryKey: ["/api/profile"], });
};
export default useGetProfileApi;
