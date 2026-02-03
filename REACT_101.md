react components are just js functions that return markup 

components could be nested in other componnets

scenario : we want to display a partticular content , only if the person is logged in, otherwise a login form 

<!-- 
let content;
if (isLoggedIn)
{content <AdminPanel />}
 else 
 {content = <LoginForm/>}

return {
<div>
{content}
</div>
};

 -->

 scenario : 
 we want to show a list of products from an array - we can map stuff from the arrays into a list 

 const products = []
 