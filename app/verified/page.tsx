import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
    title: "Office Verified | Art Heights Real Estate",
    description: "Verification details for Art Heights Real Estate L.L.C office.",
};

export default function VerifiedPage() {
    return (
        <div className="py-8 md:py-12 flex flex-col items-center gap-8 min-h-[70vh] bg-secondary/30">
            <Card className="w-[95%] md:w-[80%] max-w-4xl overflow-hidden shadow-lg border-muted">
                <CardContent className="p-0">
                    <div className="p-4 md:p-6 space-y-4">
                        {/* Verified Badge */}
                        <div className="flex justify-center">
                            <div className="w-full flex items-center justify-center gap-2 px-6 py-2 border-2 border-green-500 rounded-lg bg-green-50/50">
                                <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-green-500">
                                    <Check className="h-4 w-4 text-green-500" />
                                </div>
                                <span className="text-green-600 font-bold text-lg uppercase tracking-tight">office Verified</span>
                            </div>
                        </div>

                        {/* Office Info */}
                        <div className="space-y-4">
                            <div>
                                <p className="text-muted-foreground text-xs md:text-sm mb-0.5">Office Name</p>
                                <h2 className="text-lg md:text-xl font-bold font-sans uppercase">Art Heights Real Estate L.L.C</h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-4 md:gap-x-12">
                                <div>
                                    <p className="text-muted-foreground text-xs md:text-sm">Issue Date</p>
                                    <p className="text-base md:text-lg font-bold">11/7/2024</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground text-xs md:text-sm">Expiry Date</p>
                                    <p className="text-base md:text-lg font-bold">11/7/2026</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground text-xs md:text-sm">LicenseNumber</p>
                                    <p className="text-base md:text-lg font-bold font-sans">1387264</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground text-xs md:text-sm">Real Estate #</p>
                                    <p className="text-base md:text-lg font-bold font-sans">44123</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Activities Section */}
                    <div className="bg-slate-50 p-4 md:p-6 border-t border-muted">
                        <h3 className="text-base md:text-lg font-bold mb-2">Activities</h3>
                        <ul className="space-y-1.5 text-sm md:text-base">
                            <li className="text-slate-700">Real Estate Buying & Selling Brokerage</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>

            {/* PDF Viewer Section */}
            <div className="w-[95%] md:w-[80%] max-w-4xl">
                <div className="bg-white rounded-lg shadow-lg border border-muted overflow-hidden">
                    <div className="p-4 border-b border-muted">
                        <h3 className="text-lg font-bold">License & NOC</h3>
                    </div>
                    <div className="h-[600px] md:h-[800px] w-full bg-slate-100">
                        <iframe
                            src="/pdf/license_12_01_26_04_19_17.pdf"
                            className="w-full h-full border-0"
                            title="Trade License PDF"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
