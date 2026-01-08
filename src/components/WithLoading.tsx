import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import Spinner from "./Spinner";
import type { ComponentType } from "react";

// Higher-Order Component for loading state
export function WithLoading<P extends object>(WrappedComponent: ComponentType<P>) {
  return function WithLoadingComponent(props: P) {
    const isLoading = useSelector((state: RootState) => state.app.isLoading);

    if (isLoading) {
      return <Spinner />;
    }

    return <WrappedComponent {...props} />;
  };
}
