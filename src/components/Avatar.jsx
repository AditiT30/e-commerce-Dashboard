const Avatar = ({ initials, bg, size = "sm" }) => {
    const sizes = { sm: "w-8 h-8 text-xs", md: "w-9 h-9 text-sm", lg: "w-10 h-10 text-sm" };
    return (
        <div
            className={`${sizes[size]} rounded-full flex items-center justify-center text-white font-semibold shrink-0`}
            style={{ backgroundColor: bg }}
        >
            {initials}
        </div>
    );
};
export default Avatar;