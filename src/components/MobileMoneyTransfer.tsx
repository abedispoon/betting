import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { CreditCard, ArrowRightLeft, CheckCircle2 } from 'lucide-react';

interface MobileMoneyTransferProps {
  currentBalance: number;
  currency: "CDF" | "USD";
}

export default function MobileMoneyTransfer({ currentBalance, currency }: MobileMoneyTransferProps) {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isTransactionComplete, setIsTransactionComplete] = useState(false);
  const [transactionType, setTransactionType] = useState<'deposit' | 'withdraw'>('deposit');
  const [amount, setAmount] = useState<string>('');
  const [provider, setProvider] = useState<string>('orange');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [verificationCode, setVerificationCode] = useState<string>('');
  const [step, setStep] = useState<number>(1);
  const [transactionId, setTransactionId] = useState<string>('');
  
  const providers = [
    { id: 'orange', name: 'Orange Money' },
    { id: 'mtn', name: 'MTN Mobile Money' },
    { id: 'moov', name: 'Moov Money' },
  ];

  const resetForm = () => {
    setAmount('');
    setPhoneNumber('');
    setVerificationCode('');
    setStep(1);
    setIsTransactionComplete(false);
    setTransactionId('');
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*$/.test(value)) {
      setPhoneNumber(value);
    }
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*$/.test(value)) {
      setVerificationCode(value);
    }
  };

  const handleContinue = () => {
    if (!amount || parseInt(amount) <= 0) {
      toast({
        title: "Montant invalide",
        description: "Veuillez entrer un montant valide.",
        variant: "destructive"
      });
      return;
    }

    if (!phoneNumber || phoneNumber.length < 8) {
      toast({
        title: "Numéro invalide",
        description: "Veuillez entrer un numéro de téléphone valide.",
        variant: "destructive"
      });
      return;
    }

    if (transactionType === 'withdraw' && parseInt(amount) > currentBalance) {
      toast({
        title: "Solde insuffisant",
        description: "Votre solde est insuffisant pour ce retrait.",
        variant: "destructive"
      });
      return;
    }

    setStep(2);
    setTransactionId(`TX-${Math.floor(Math.random() * 1000000)}`);
  };

  const handleVerify = () => {
    if (!verificationCode || verificationCode.length < 4) {
      toast({
        title: "Code invalide",
        description: "Veuillez entrer un code de vérification valide.",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      setIsTransactionComplete(true);
      
      if (transactionType === 'deposit') {
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
          const user = JSON.parse(currentUser);
          user.balance = user.balance + parseInt(amount);
          localStorage.setItem('currentUser', JSON.stringify(user));
        }
      } else {
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
          const user = JSON.parse(currentUser);
          user.balance = user.balance - parseInt(amount);
          localStorage.setItem('currentUser', JSON.stringify(user));
        }
      }
      
      toast({
        title: transactionType === 'deposit' ? "Dépôt réussi!" : "Retrait réussi!",
        description: `${amount} XAF ont été ${transactionType === 'deposit' ? 'ajoutés à' : 'retirés de'} votre compte.`,
      });
    }, 2000);
  };

  const handleNewTransaction = () => {
    resetForm();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Transferts Mobile Money
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="deposit" onValueChange={(value) => setTransactionType(value as 'deposit' | 'withdraw')}>
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="deposit">Dépôt</TabsTrigger>
            <TabsTrigger value="withdraw">Retrait</TabsTrigger>
          </TabsList>
          
          <TabsContent value="deposit">
            {!isTransactionComplete ? (
              step === 1 ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="deposit-amount">Montant à déposer (XAF)</Label>
                    <Input
                      id="deposit-amount"
                      type="text"
                      placeholder="Exemple: 5000"
                      value={amount}
                      onChange={handleAmountChange}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="deposit-provider">Opérateur Mobile Money</Label>
                    <Select value={provider} onValueChange={setProvider}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un opérateur" />
                      </SelectTrigger>
                      <SelectContent>
                        {providers.map((p) => (
                          <SelectItem key={p.id} value={p.id}>
                            {p.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="deposit-phone">Numéro Mobile Money</Label>
                    <Input
                      id="deposit-phone"
                      type="tel"
                      placeholder="Exemple: 655123456"
                      value={phoneNumber}
                      onChange={handlePhoneChange}
                    />
                    <p className="text-xs text-gray-500">
                      Vous recevrez un code de confirmation via SMS à ce numéro.
                    </p>
                  </div>
                  
                  <Button 
                    className="w-full mt-4" 
                    onClick={handleContinue}
                  >
                    Continuer
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h3 className="font-medium mb-2">Détails du dépôt</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Opérateur:</span>
                        <span>{providers.find(p => p.id === provider)?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Montant:</span>
                        <span>{parseInt(amount).toLocaleString()} XAF</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Numéro:</span>
                        <span>{phoneNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Référence:</span>
                        <span>{transactionId}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="deposit-code">Code de vérification</Label>
                    <Input
                      id="deposit-code"
                      type="text"
                      placeholder="Exemple: 1234"
                      value={verificationCode}
                      onChange={handleCodeChange}
                    />
                    <p className="text-xs text-gray-500">
                      Pour cette démo, saisissez n'importe quel code à 4 chiffres.
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <Button 
                      disabled={isProcessing}
                      onClick={handleVerify}
                    >
                      {isProcessing ? "Traitement en cours..." : "Confirmer le dépôt"}
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={() => setStep(1)}
                      disabled={isProcessing}
                    >
                      Retour
                    </Button>
                  </div>
                </div>
              )
            ) : (
              <div className="text-center py-8">
                <div className="flex justify-center mb-4">
                  <CheckCircle2 className="h-16 w-16 text-green-500" />
                </div>
                <h3 className="text-lg font-medium mb-2">Dépôt réussi!</h3>
                <p className="text-gray-500 mb-6">
                  Votre compte a été crédité de {parseInt(amount).toLocaleString()} XAF.
                </p>
                <div className="p-4 bg-muted/50 rounded-lg mb-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Référence:</span>
                      <span>{transactionId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Date:</span>
                      <span>{new Date().toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Nouveau solde:</span>
                      <span className="font-medium">{(currentBalance + parseInt(amount)).toLocaleString()} XAF</span>
                    </div>
                  </div>
                </div>
                <Button onClick={handleNewTransaction}>
                  Nouvelle transaction
                </Button>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="withdraw">
            {!isTransactionComplete ? (
              step === 1 ? (
                <div className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Solde disponible:</span>
                      <span className="font-medium">{currentBalance.toLocaleString()} XAF</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="withdraw-amount">Montant à retirer (XAF)</Label>
                    <Input
                      id="withdraw-amount"
                      type="text"
                      placeholder="Exemple: 5000"
                      value={amount}
                      onChange={handleAmountChange}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="withdraw-provider">Opérateur Mobile Money</Label>
                    <Select value={provider} onValueChange={setProvider}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un opérateur" />
                      </SelectTrigger>
                      <SelectContent>
                        {providers.map((p) => (
                          <SelectItem key={p.id} value={p.id}>
                            {p.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="withdraw-phone">Numéro Mobile Money</Label>
                    <Input
                      id="withdraw-phone"
                      type="tel"
                      placeholder="Exemple: 655123456"
                      value={phoneNumber}
                      onChange={handlePhoneChange}
                    />
                  </div>
                  
                  <Button 
                    className="w-full mt-4" 
                    onClick={handleContinue}
                  >
                    Continuer
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h3 className="font-medium mb-2">Détails du retrait</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Opérateur:</span>
                        <span>{providers.find(p => p.id === provider)?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Montant:</span>
                        <span>{parseInt(amount).toLocaleString()} XAF</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Numéro:</span>
                        <span>{phoneNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Référence:</span>
                        <span>{transactionId}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="withdraw-code">Code de vérification</Label>
                    <Input
                      id="withdraw-code"
                      type="text"
                      placeholder="Exemple: 1234"
                      value={verificationCode}
                      onChange={handleCodeChange}
                    />
                    <p className="text-xs text-gray-500">
                      Pour cette démo, saisissez n'importe quel code à 4 chiffres.
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <Button 
                      disabled={isProcessing}
                      onClick={handleVerify}
                    >
                      {isProcessing ? "Traitement en cours..." : "Confirmer le retrait"}
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={() => setStep(1)}
                      disabled={isProcessing}
                    >
                      Retour
                    </Button>
                  </div>
                </div>
              )
            ) : (
              <div className="text-center py-8">
                <div className="flex justify-center mb-4">
                  <CheckCircle2 className="h-16 w-16 text-green-500" />
                </div>
                <h3 className="text-lg font-medium mb-2">Retrait réussi!</h3>
                <p className="text-gray-500 mb-6">
                  {parseInt(amount).toLocaleString()} XAF ont été envoyés vers votre compte Mobile Money.
                </p>
                <div className="p-4 bg-muted/50 rounded-lg mb-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Référence:</span>
                      <span>{transactionId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Date:</span>
                      <span>{new Date().toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Nouveau solde:</span>
                      <span className="font-medium">{(currentBalance - parseInt(amount)).toLocaleString()} XAF</span>
                    </div>
                  </div>
                </div>
                <Button onClick={handleNewTransaction}>
                  Nouvelle transaction
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
