import { MigrationContext } from "@/components/support/MigrationContext";
import { ContractStrengths } from "@/components/support/ContractStrengths";
import { RevokeGuide } from "@/components/support/RevokeGuide";
import { HowToVote } from "@/components/support/HowToVote";
import { FAQ } from "@/components/support/FAQ";
import { CommunityLinks } from "@/components/support/CommunityLinks";

export default function SupportPage() {
  return (
    <div>
      <MigrationContext />
      <ContractStrengths />
      <RevokeGuide />
      <HowToVote />
      <FAQ />
      <CommunityLinks />
    </div>
  );
}
