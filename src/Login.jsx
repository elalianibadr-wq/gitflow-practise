function Login() { 

  return ( 

    <main> 

      <h1>Connexion</h1> 

      <form> 

        <label htmlFor="email">Adresse e-mail</label> 

        <input id="email" type="email" placeholder="exemple@email.com" /> 

  

        <label htmlFor="password">Mot de passe</label> 

        <i 

nput id="password" type="password" placeholder="Mot de passe" /> 

  

        <button type="submit">Se connecter</button> 

      </form> 

    </main> 

  ); 

} 

  

export default Login; 