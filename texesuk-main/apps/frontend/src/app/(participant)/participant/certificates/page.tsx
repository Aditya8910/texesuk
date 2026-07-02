"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { participantApi, type Certificate } from "@/lib/api/participant-api";
import { useAuth } from "@/lib/auth/auth-context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Modal } from "@/components/ui/modal";
import Link from "next/link";

export default function CertificatesPage() {
  const { user } = useAuth();
  const userId = user?.id || "";

  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  // Queries
  const { data: certificates = [], isLoading } = useQuery({
    queryKey: ["participant", "certificates", userId],
    queryFn: () => participantApi.getCertificates(userId),
    enabled: !!userId,
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800">Earned Accreditations</h1>
        <p className="text-slate-500 text-sm">
          Access your verified certificate credentials. Share your coding achievements with employers.
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : certificates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <Card key={cert.id} className="hover:shadow-lg transition-shadow border border-slate-200 overflow-hidden flex flex-col justify-between">
              <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">
                  Verified Credential
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  ID: {cert.id.toUpperCase()}
                </span>
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-1">
                  <h3 className="font-extrabold text-slate-800 text-sm leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    Issued: {new Date(cert.issuedAt).toLocaleDateString()}
                  </p>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                  {cert.description}
                </p>
                <div className="pt-2 border-t border-slate-100 text-xs space-y-1">
                  <span className="text-slate-400 font-medium block">ISSUER</span>
                  <span className="font-bold text-slate-700">{cert.issuerName}</span>
                </div>
              </CardContent>
              <div className="p-6 pt-0">
                <Button
                  onClick={() => setSelectedCert(cert)}
                  className="w-full text-xs font-bold cursor-pointer"
                >
                  View & Download
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border border-dashed border-slate-300">
          <CardContent className="p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14" />
              </svg>
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-slate-800 text-lg">No Certificates Yet</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                You haven&apos;t earned any certificates yet. Register for hackathons and pass their coding assessments to earn accreditations!
              </p>
            </div>
            <Link
              href="/participant/assessments"
              className="inline-flex items-center gap-1.5 py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all"
            >
              Start Coding Assessments
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Styled Printable Certificate Viewer Modal */}
      {selectedCert && (
        <Modal
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
          title="Credential Preview"
        >
          <div className="space-y-6 pt-2">
            {/* Styled certificate frame */}
            <div
              id="certificate-print-area"
              className="p-8 border-4 border-slate-700 bg-slate-50 rounded-lg text-center relative overflow-hidden flex flex-col justify-between aspect-[1.414/1] shadow-inner"
            >
              {/* Decorative corner styles */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-slate-700" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-slate-700" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-slate-700" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-slate-700" />

              <div className="space-y-1">
                <span className="text-[10px] tracking-widest uppercase font-bold text-slate-400">
                  Official Verification Credential
                </span>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">
                  CERTIFICATE OF COMPLETION
                </h3>
              </div>

              <div className="space-y-2">
                <span className="text-xs text-slate-400 block font-semibold italic">This is proudly presented to</span>
                <h4 className="text-xl font-bold text-blue-900 border-b border-slate-200 pb-1 max-w-sm mx-auto">
                  {user?.firstName} {user?.lastName}
                </h4>
                <p className="text-slate-600 text-[10px] leading-relaxed max-w-md mx-auto">
                  For successfully participating in and passing all coding assessment criteria of
                  <br />
                  <span className="font-bold text-slate-700">{selectedCert.title.replace("Certificate of Completion - ", "")}</span>.
                </p>
              </div>

              <div className="flex justify-between items-end pt-4 text-left">
                <div className="text-[8px] space-y-1 text-slate-500">
                  <span className="block">ISSUED DATE: <span className="font-semibold text-slate-700">{new Date(selectedCert.issuedAt).toLocaleDateString()}</span></span>
                  <span className="block font-mono">CREDENTIAL ID: <span className="font-semibold text-slate-700">{selectedCert.id.toUpperCase()}</span></span>
                </div>
                <div className="text-right space-y-1">
                  <span className="text-[10px] font-bold text-slate-800 block border-t border-slate-300 pt-1">
                    {selectedCert.issuerName}
                  </span>
                  <span className="text-[8px] text-slate-400 block">Texesuk SaaS Platform</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t border-slate-100 print:hidden">
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="px-4 py-2 border rounded-lg border-slate-300 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                🖨️ Print Certificate
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
