// Variables
const mname = prompt("Enter the Profile Name") || "";
const posts = Number(prompt("Enter the Number of Posts"));
const followers = Number(prompt("Enter the Number of Followers"));
const following = Number(prompt("Enter the Number of Following"));
const Bio = prompt("Enter the Bio") || "";

// Data types example
const profile =
{
    profilname: mname,
    profilepost: Number.isFinite(posts) ? posts : 0,
    profilefollowers: Number.isFinite(followers) ? followers : 0,
    profilefollowing: Number.isFinite(following) ? following : 0,
    profileBio: Bio
};

function getEmployee() {
    alert(
        "Profile: " + profile.profilname +
        "\nPosts: " + profile.profilepost +
        "\nFollowers: " + profile.profilefollowers +
        "\nFollowing: " + profile.profilefollowing +
        "\nBio: " + profile.profileBio
    );

    console.log("Profile:", profile);
    console.log("Profile Name:", profile.profilname, typeof profile.profilname);
    console.log("Posts:", profile.profilepost, typeof profile.profilepost);
    console.log("Followers:", profile.profilefollowers, typeof profile.profilefollowers);
    console.log("Following:", profile.profilefollowing, typeof profile.profilefollowing);
    console.log("Bio:", profile.profileBio, typeof profile.profileBio);
}