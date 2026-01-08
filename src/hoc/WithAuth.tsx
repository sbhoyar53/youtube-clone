import { useAuth } from "../hooks/useAuth";

/**<P extends object> denotes that withAuth is a function that takes a React component which expects props of type P,
and it returns a new component that also accepts those same props*/
export function WithAuth<P extends object>(Component: React.ComponentType) {
    return function ProtectedComponent(props: P) {

       const {isAuthenticated, loading} = useAuth();

       if(loading) {
          return <p>Checking Authentication...</p>
       }
       if(!isAuthenticated) {
        // return <navigate to="/login" replace />
        //retrun to login page
         console.log("return to login page as isAuthenticated=",isAuthenticated);
         return
       }
       return <Component {...props} />
    }
}