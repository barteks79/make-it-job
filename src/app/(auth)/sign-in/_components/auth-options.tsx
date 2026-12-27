'use client';

import { useSignInOptions } from '@/store/sign-in-options';

import Link from 'next/link';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export function AuthOptions() {
  const { rememberMe, setRememberMe } = useSignInOptions();

  return (
    <div className="flex justify-between items-center text-sm">
      <Label htmlFor="remember" className="font-normal">
        <Checkbox
          id="remember"
          checked={rememberMe}
          onCheckedChange={checked => setRememberMe(checked === true)}
        />
        Remember me
      </Label>

      <Link href="/forgot-password" className="text-muted-foreground hover:text-foreground">
        Forgot password?
      </Link>
    </div>
  );
}
