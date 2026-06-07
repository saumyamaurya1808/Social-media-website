import { useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";

export const useNotification = () => {

  const context = useContext(NotificationContext);

  // Safety Check
  if (!context) {
    throw new Error(
      "useNotification must be used inside NotificationProvider"
    );
  }

  return context;
};

export default useNotification;