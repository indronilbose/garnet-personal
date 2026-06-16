import Image from "next/image";

interface IconProps {
  className?: string;
}

export const GarnetIcon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/garnet-icon.svg" alt="Garnet" width={24} height={24} className={className} />
);

export const BFSI_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-bfsi-icon.svg" alt="BFSI" width={24} height={24} className={className} />
);

export const EMP_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-emp-icon.svg" alt="EMP" width={24} height={24} className={className} />
);

export const Govt_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-govt-icon.svg" alt="Government" width={24} height={24} className={className} />
);

export const HC_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-hc-icon.svg" alt="Healthcare" width={24} height={24} className={className} />
);

export const IAM_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-iam-icon.svg" alt="IAM" width={24} height={24} className={className} />
);

export const IndMgf_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-ind-mgf-icon.svg" alt="Manufacturing" width={24} height={24} className={className} />
);

export const ITDR_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-itdr-icon.svg" alt="ITDR" width={24} height={24} className={className} />
);

export const ITES_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-ites-icon.svg" alt="ITES" width={24} height={24} className={className} />
);

export const MFA_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-mfa-icon.svg" alt="MFA" width={24} height={24} className={className} />
);

export const PAM_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-pam-icon.svg" alt="PAM" width={24} height={24} className={className} />
);

export const Resource_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-resource-icon.svg" alt="Resource" width={24} height={24} className={className} />
);

export const SM_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-sm-icon.svg" alt="Secrets Management" width={24} height={24} className={className} />
);

export const SSO_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-sso-icon.svg" alt="SSO" width={24} height={24} className={className} />
);

export const User_Icon = ({ className }: IconProps) => (
  <Image src="/megamenu-icons/mm-user-icon.svg" alt="User" width={24} height={24} className={className} />
);
