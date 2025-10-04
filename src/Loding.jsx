import { ClipLoader, MoonLoader } from "react-spinners";

const Loding = () => {
    return (
        <div className="min-h-[calc(100vh-243px)] flex justify-center items-center">
            <div>
                <MoonLoader
                color="red"
                size={100}
                />
            </div>
        </div>
    );
};

export default Loding;