import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export interface UserRating {
  id: number;
  matchId: number;
  date: string;
  homeTeam: string;
  awayTeam: string;
  competition: string;
  playerId: number;
  playerName: string;
  playerTeam: string;
  rating: number;
}

export async function getUserStats(userId: number): Promise<UserRating[]> {
  const rows = await prisma.player_rating.findMany({
    where: {
      user_id: userId,
      match_id: { not: null },
    },
    orderBy: { created_at: "desc" },
    select: {
      id: true,
      match_id: true,
      player_id: true,
      rating: true,
      created_at: true,
      match: {
        select: {
          match_date: true,
          home_team: true,
          away_team: true,
          league: true,
        },
      },
      player: {
        select: {
          full_name: true,
          team: { select: { nombre: true } },
        },
      },
    },
  });
  
  return rows.flatMap((row) => {
    if (row.match_id === null || !row.match) return [];

    return [
      {
        id: row.id,
        matchId: row.match_id,
        date: (row.match.match_date ?? row.created_at).toISOString(),
        homeTeam: row.match.home_team,
        awayTeam: row.match.away_team,
        competition: row.match.league,
        playerId: row.player_id,
        playerName: row.player.full_name,
        playerTeam: row.player.team.nombre,
        rating: row.rating,
      },
    ];
  });
}