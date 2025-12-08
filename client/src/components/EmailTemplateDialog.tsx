import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { Copy, Mail } from 'lucide-react';

interface EmailTemplateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: number;
  projectTitle: string;
  project: any; // Full project object with contacts
}

export function EmailTemplateDialog({ open, onOpenChange, projectId, projectTitle, project }: EmailTemplateDialogProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState<number | null>(null);
  const [userData, setUserData] = useState({
    yourName: '',
    yourCompany: '',
    yourTitle: '',
    yourEmail: '',
    yourPhone: '',
    yourService: '',
    yearsExperience: '10',
    similarProject: '',
  });

  // Get all templates
  const { data: templates } = trpc.emailTemplates.list.useQuery();

  // Get personalized email
  const { data: personalizedEmail, isLoading: isPersonalizing } = trpc.emailTemplates.personalize.useQuery(
    {
      templateId: selectedTemplateId!,
      projectId,
      userData,
    },
    {
      enabled: selectedTemplateId !== null && userData.yourName !== '' && userData.yourCompany !== '',
    }
  );

  const handleCopyToClipboard = () => {
    if (!personalizedEmail) return;

    const fullEmail = `Subject: ${personalizedEmail.subject}\n\n${personalizedEmail.body}`;
    navigator.clipboard.writeText(fullEmail);
    toast.success('Email copied to clipboard!');
  };

  const handleOpenEmailClient = () => {
    if (!personalizedEmail) return;

    const firstContactEmail = project?.contacts?.[0]?.email || '';
    const mailto = `mailto:${firstContactEmail}?subject=${encodeURIComponent(
      personalizedEmail.subject
    )}&body=${encodeURIComponent(personalizedEmail.body)}`;
    window.location.href = mailto;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Email Templates for {projectTitle}</DialogTitle>
          <DialogDescription>
            Choose a template and personalize it with your information. All templates are pre-written and ready to send.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Template Selection */}
          <div>
            <Label htmlFor="template">Select Template</Label>
            <Select
              value={selectedTemplateId?.toString() || ''}
              onValueChange={(value) => setSelectedTemplateId(parseInt(value))}
            >
              <SelectTrigger id="template">
                <SelectValue placeholder="Choose an email template..." />
              </SelectTrigger>
              <SelectContent>
                {templates?.map((template) => (
                  <SelectItem key={template.id} value={template.id.toString()}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedTemplateId && templates && (
              <p className="text-sm text-muted-foreground mt-2">
                {templates.find((t) => t.id === selectedTemplateId)?.description}
              </p>
            )}
          </div>

          {/* User Information Form */}
          {selectedTemplateId && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="yourName">Your Name *</Label>
                  <Input
                    id="yourName"
                    value={userData.yourName}
                    onChange={(e) => setUserData({ ...userData, yourName: e.target.value })}
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <Label htmlFor="yourCompany">Your Company *</Label>
                  <Input
                    id="yourCompany"
                    value={userData.yourCompany}
                    onChange={(e) => setUserData({ ...userData, yourCompany: e.target.value })}
                    placeholder="Acme Services Pty Ltd"
                  />
                </div>
                <div>
                  <Label htmlFor="yourTitle">Your Title</Label>
                  <Input
                    id="yourTitle"
                    value={userData.yourTitle}
                    onChange={(e) => setUserData({ ...userData, yourTitle: e.target.value })}
                    placeholder="Business Development Manager"
                  />
                </div>
                <div>
                  <Label htmlFor="yourService">Your Service</Label>
                  <Input
                    id="yourService"
                    value={userData.yourService}
                    onChange={(e) => setUserData({ ...userData, yourService: e.target.value })}
                    placeholder="civil engineering, equipment hire, etc."
                  />
                </div>
                <div>
                  <Label htmlFor="yourEmail">Your Email</Label>
                  <Input
                    id="yourEmail"
                    type="email"
                    value={userData.yourEmail}
                    onChange={(e) => setUserData({ ...userData, yourEmail: e.target.value })}
                    placeholder="john@acme.com.au"
                  />
                </div>
                <div>
                  <Label htmlFor="yourPhone">Your Phone</Label>
                  <Input
                    id="yourPhone"
                    value={userData.yourPhone}
                    onChange={(e) => setUserData({ ...userData, yourPhone: e.target.value })}
                    placeholder="+61 8 1234 5678"
                  />
                </div>
              </div>

              {/* Email Preview */}
              {personalizedEmail && !isPersonalizing && (
                <div className="border rounded-lg p-4 bg-muted/50">
                  <h3 className="font-semibold mb-2">Email Preview</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Subject:</p>
                      <p className="font-medium">{personalizedEmail.subject}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Body:</p>
                      <Textarea
                        value={personalizedEmail.body}
                        readOnly
                        className="min-h-[300px] font-mono text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {isPersonalizing && (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                  <p className="text-sm text-muted-foreground">Personalizing template...</p>
                </div>
              )}

              {/* Action Buttons */}
              {personalizedEmail && !isPersonalizing && (
                <div className="flex gap-3">
                  <Button onClick={handleCopyToClipboard} variant="outline" className="flex-1">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy to Clipboard
                  </Button>
                  {project?.contacts && project.contacts.length > 0 && (
                    <Button onClick={handleOpenEmailClient} className="flex-1">
                      <Mail className="w-4 h-4 mr-2" />
                      Open in Email Client
                    </Button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
