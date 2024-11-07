function DeclarationEdit() {
  return (
    <article className="bg-white shadow-md rounded-md w-1/2 mx-auto p-4 ">
      <h1 className="mb-2 text-xl font-bold">Déclarer une naissance</h1>
      <form action="">
        <h3 className="border-b border-gray-900">Informations sur l'enfant</h3>
        <div className="form-field">
          <label htmlFor="child-firstname">Prénom</label>
          <input
            type="text"
            name=""
            id="child-firstname"
            placeholder="Saisir le prénom de l'enfant"
          />
          <p className="text-red-600"></p>
        </div>
        <div className="form-field">
          <label htmlFor="child-lastName">Nom</label>
          <input
            type="text"
            name=""
            id="child-lastName"
            placeholder="Saisir le nom de l'enfant"
          />
          <p className="text-red-600"></p>
        </div>
        <div className="form-field">
          <label htmlFor="child-birthDate">
            Date et Heure de Naissance de l'enfant
          </label>
          <div className="flex justify-between items-center gap-2">
            <input
              type="date"
              name=""
              id="child-birthDate"
              placeholder="Saisir la date de naissance de l'enfant"
            />
            <input
              type="time"
              name=""
              id="child-birthDate"
              placeholder="Saisir l'heure de naissance de l'enfant"
            />
          </div>
          <p className="text-red-600"></p>
        </div>
        <button type="submit">Enregistrer</button>
      </form>
    </article>
  );
}

export default DeclarationEdit;
