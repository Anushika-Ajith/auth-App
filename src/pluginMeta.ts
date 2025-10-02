export const pluginMeta = {
  name: "Authentication",
  routes: [
    {
      path: "/login",
      component: "./Login", 
      permissions: ["*"],    
      navLabel: "Login",
    },
    {
      path: "/profile",
      component: "./UserProfile",
      permissions: ["user", "admin"],
      navLabel: "Profile",
    },
  ],
};

export default pluginMeta;
