import { Button } from "@/shared/ui/Button";
import { logout } from "../api/logout";

export function LogoutButton() {
  return (
    <form action={logout}>
      <Button
        type="submit"
        className="w-full text-center rounded-lg border border-neutral-800 px-3 py-2 text-sm text-neutral-300  hover:bg-red-500 hover:text-white"
      >
        Вийти
      </Button>
    </form>
  );
}
