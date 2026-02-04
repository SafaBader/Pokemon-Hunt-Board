
export async function fetchTypePokemon(type, { signal } = {}) {
  const res = await fetch(`https://pokeapi.co/api/v2/type/${type}`, { signal });

  if (!res.ok) {
    throw new Error(`Failed to fetch type ${type}`);
  }

  const data = await res.json();

  return data.pokemon.map((p) => p.pokemon.name);
}

export async function fetchPokemonDetails(name, { signal } = {}) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`, { signal });

  if (!res.ok) {
    throw new Error(`Failed to fetch pokemon ${name}`);
  }

  const data = await res.json();

  const types = data.types.map((t) => t.type.name);

  const hp = data.stats.find((s) => s.stat.name === "hp")?.base_stat ?? 0;
  const attack =
    data.stats.find((s) => s.stat.name === "attack")?.base_stat ?? 0;

  const image =
    data.sprites?.other?.["official-artwork"]?.front_default ||
    data.sprites?.front_default ||
    "";

  return { id: data.id, name: data.name, types, hp, attack, image };
}

export async function scanBiome(biomeTypes, { signal } = {}) {
  const lists = await Promise.all(
    biomeTypes.map(async (type) => {
      const res = await fetch(`https://pokeapi.co/api/v2/type/${type}`, {
        signal,
      });

      if (!res.ok) {
        throw new Error(`Failed to fetch type ${type}`);
      }

      const data = await res.json();
      return data.pokemon.map((p) => p.pokemon.name);
    })
  );

  const allNames = lists.flat();

  const unique = [...new Set(allNames)];
  unique.sort(() => Math.random() - 0.5);
  const chosen = unique.slice(0, 6);

  const details = await Promise.all(
    chosen.map(async (name) => {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name}`,
        { signal }
      );

      if (!res.ok) {
        throw new Error(`Failed to fetch pokemon ${name}`);
      }

      const data = await res.json();

      return {
        id: data.id,
        name: data.name,
        types: data.types.map((t) => t.type.name),
        hp: data.stats.find((s) => s.stat.name === "hp")?.base_stat ?? 0,
        attack:
          data.stats.find((s) => s.stat.name === "attack")?.base_stat ?? 0,
        image:
          data.sprites?.other?.["official-artwork"]?.front_default ||
          data.sprites?.front_default ||
          "",
      };
    })
  );

  return details;
}
