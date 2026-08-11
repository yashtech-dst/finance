export const getMe = async (req, res) => {
    const user = req.user;

    res.json({message: "Me fetched", user, status: 200});
}