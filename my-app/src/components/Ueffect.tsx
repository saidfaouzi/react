import { useEffect, useState } from "react";

export default function Ueffect()
{
    const [reflect, setReflect] = useState<boolean>(true);
    const [eff, setEff] = useState<boolean>(false);

    useEffect(() => {
        setReflect(!reflect);
    }, [eff]);
    return (
        <div>
            {reflect ?
            <div>deleted</div>
                :
            <div>writed</div>
            }
            <button onClick={() => {
                setEff(!eff);
            }}> {eff ? "write" : "delete"}</button>
        </div>
    );
}