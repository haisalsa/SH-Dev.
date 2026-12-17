
import { useState, useEffect } from "react";

function useApi(fetchFunction) {
    const [result, setResult] = useState({
        source: null,
        data: null,
        error: ""
    });

    useEffect(() => {
        let active = true;

        async function loadData() {
            try {
                const data = await fetchFunction();

                if (active) {
                    setResult({
                        source: fetchFunction,
                        data,
                        error: ""
                    });
                }
            } catch (err) {
                if (active) {
                    setResult({
                        source: fetchFunction,
                        data: null,
                        error:
                            err.response?.status === 404
                                ? "No record found."
                                : "Unable to load data. Please try again."
                    });
                }
            }
        }

        loadData();

        return () => {
            active = false;
        };
    }, [fetchFunction]);

    const loading = result.source !== fetchFunction;

    return {
        data: loading ? null : result.data,
        loading,
        error: loading ? "" : result.error
    };
}

export default useApi;
