
function LoadingSpinner({ message = "Loading..." }) {
    return (
        <div className="text-center py-5" role="status">
            <div className="spinner-border text-primary mb-3" />

            <p className="text-muted-custom">
                {message}
            </p>
        </div>
    );
}

export default LoadingSpinner;
