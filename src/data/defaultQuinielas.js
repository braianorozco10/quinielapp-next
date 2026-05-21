export const DEFAULT_QUINIELAS = [
  {
    id: "office",
    groupName: "Amigos de la Oficina",
    submitted: false,
    matches: [
      {
        id: "m1",
        homeTeam: "Real Madrid",
        awayTeam: "Barcelona",
        round: "JORNADA 34",
        status: "POR JUGAR"
      },
      {
        id: "m2",
        homeTeam: "Atlético Madrid",
        awayTeam: "Sevilla",
        round: "JORNADA 34",
        status: "POR JUGAR"
      }
    ],
    picks: {}
  },
  {
    id: "neighborhood",
    groupName: "Los del Barrio",
    submitted: false,
    matches: [
      {
        id: "m1",
        homeTeam: "Valencia",
        awayTeam: "Villarreal",
        round: "JORNADA 34",
        status: "POR JUGAR"
      },
      {
        id: "m2",
        homeTeam: "Real Sociedad",
        awayTeam: "Athletic Club",
        round: "JORNADA 34",
        status: "POR JUGAR"
      },
      {
        id: "m3",
        homeTeam: "Girona",
        awayTeam: "Betis",
        round: "JORNADA 34",
        status: "POR JUGAR"
      }
    ],
    picks: {}
  },
  {
    id: "champions",
    groupName: "Liga de Campeones",
    submitted: true,
    matches: [
      {
        id: "m1",
        homeTeam: "Bayern Munich",
        awayTeam: "PSG",
        round: "SEMIFINAL",
        status: "POR JUGAR"
      },
      {
        id: "m2",
        homeTeam: "Inter",
        awayTeam: "Arsenal",
        round: "SEMIFINAL",
        status: "POR JUGAR"
      }
    ],
    picks: {
      m1: { home: "2", away: "1" },
      m2: { home: "1", away: "1" }
    }
  }
];

export function mergeQuinielas(userQuinielas) {
  if (!userQuinielas || userQuinielas.length === 0) {
    return DEFAULT_QUINIELAS.map((q) => ({ ...q, picks: { ...q.picks } }));
  }
  return userQuinielas;
}

export function createQuinielaForGroup(groupKey, groupName) {
  return {
    id: groupKey,
    groupName,
    submitted: false,
    matches: [
      {
        id: "m1",
        homeTeam: "Real Madrid",
        awayTeam: "Barcelona",
        round: "JORNADA 1",
        status: "POR JUGAR"
      },
      {
        id: "m2",
        homeTeam: "Atlético Madrid",
        awayTeam: "Sevilla",
        round: "JORNADA 1",
        status: "POR JUGAR"
      }
    ],
    picks: {}
  };
}
