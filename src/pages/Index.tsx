import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isOnboarded } from "@/lib/store";
import Onboarding from "./Onboarding";

export default function Index() {
  const navigate = useNavigate();

  useEffect(() => {
    if (isOnboarded()) {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  if (isOnboarded()) return null;

  return <Onboarding />;
}
