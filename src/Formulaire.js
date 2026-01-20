

export default function Formulaire() {
  return (
    <form>
      <h2>Formulaire d'inscription</h2>

      <label htmlFor="nom">Nom</label>
      <input type="text" id="nom" placeholder="Entrer votre nom" />

      <label htmlFor="email">Email</label>
      <input type="email" id="email" placeholder="Entrer votre email" />

      <label htmlFor="password">Password</label>
      <input type="password" id="password" placeholder="Entrer votre password" />

      <button type="submit">Ajouter</button>
    </form>
  );
}
