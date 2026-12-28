import { ExternalLink, FileText, Github, Hash, Linkedin, Mail, SunMoon } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useTheme } from "@/hooks/use-theme";
import { toast } from "@/hooks/use-toast";
import { PORTFOLIO } from "../data/portfolio";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sections: { label: string; href: string }[];
};

export default function CommandMenu({ open, onOpenChange, sections }: Props) {
  const { toggle } = useTheme();
  const { email, github, linkedin, resumeDataML, resumeFinConsulting } = PORTFOLIO.personalInfo;
  const demo = PORTFOLIO.projects.find((project) => project.featured)?.links.demo;

  const run = (action: () => void) => {
    onOpenChange(false);
    action();
  };
  const openLink = (url: string) => run(() => window.open(url, "_blank", "noopener,noreferrer"));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast({ title: "Email copied", description: email });
    } catch {
      toast({ title: "Couldn't copy automatically", description: email });
    }
  };

  // Wait for the menu to close and unlock scrolling before jumping.
  const goTo = (href: string) =>
    run(() => setTimeout(() => document.querySelector(href)?.scrollIntoView(), 250));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0">
        <DialogTitle className="sr-only">Quick menu</DialogTitle>
        <DialogDescription className="sr-only">
          Jump to a section, open a link or copy my email.
        </DialogDescription>
        <Command>
          <CommandInput placeholder="Where to?" className="h-12" />
          <CommandList>
            <CommandEmpty>Nothing found.</CommandEmpty>
            <CommandGroup heading="Actions">
              {demo && (
                <CommandItem onSelect={() => openLink(demo)}>
                  <ExternalLink /> Try FinanceRAG
                </CommandItem>
              )}
              <CommandItem onSelect={() => run(copyEmail)}>
                <Mail /> Copy email address
              </CommandItem>
              <CommandItem onSelect={() => run(toggle)}>
                <SunMoon /> Switch light / dark mode
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Go to">
              {sections.map((section) => (
                <CommandItem key={section.href} onSelect={() => goTo(section.href)}>
                  <Hash /> {section.label}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Links">
              <CommandItem onSelect={() => openLink(github)}>
                <Github /> GitHub
              </CommandItem>
              <CommandItem onSelect={() => openLink(linkedin)}>
                <Linkedin /> LinkedIn
              </CommandItem>
              <CommandItem onSelect={() => openLink(resumeDataML)}>
                <FileText /> Data / ML Resume
              </CommandItem>
              <CommandItem onSelect={() => openLink(resumeFinConsulting)}>
                <FileText /> Finance / Consulting Resume
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
