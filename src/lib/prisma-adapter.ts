import { PrismaAdapter } from "@auth/prisma-adapter";
import type { Adapter, AdapterUser } from "next-auth/adapters";
import { prisma } from "@/lib/prisma";

type UserData = Record<string, unknown> & { image?: string | null };

function toPrismaUserData(data: UserData) {
  const { image, ...rest } = data;
  return {
    ...rest,
    ...(image !== undefined ? { avatar: image } : {}),
  };
}

function toAdapterUser(user: {
  id: string;
  name: string | null;
  email: string;
  emailVerified: Date | null;
  avatar: string | null;
  role: "ADMIN" | "CUSTOMER";
}): AdapterUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    emailVerified: user.emailVerified,
    image: user.avatar,
    role: user.role,
    avatar: user.avatar,
  };
}

export function CustomPrismaAdapter(): Adapter {
  const base = PrismaAdapter(prisma);

  return {
    ...base,
    createUser: async (data) => {
      const { id: _id, ...userData } = data;
      const user = await prisma.user.create({
        data: toPrismaUserData(userData) as Parameters<typeof prisma.user.create>[0]["data"],
      });

      await Promise.all([
        prisma.cart.create({ data: { userId: user.id } }),
        prisma.wishlist.create({ data: { userId: user.id } }),
      ]);

      return toAdapterUser(user);
    },
    updateUser: async (data) => {
      const { id, ...userData } = data;
      const user = await prisma.user.update({
        where: { id },
        data: toPrismaUserData(userData),
      });
      return toAdapterUser(user);
    },
    getUser: async (id) => {
      const user = await prisma.user.findUnique({ where: { id } });
      return user ? toAdapterUser(user) : null;
    },
    getUserByEmail: async (email) => {
      const user = await prisma.user.findUnique({ where: { email } });
      return user ? toAdapterUser(user) : null;
    },
    getUserByAccount: async (providerAccountId) => {
      const user = await base.getUserByAccount!(providerAccountId);
      if (!user) return null;
      const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
      return dbUser ? toAdapterUser(dbUser) : null;
    },
  };
}
