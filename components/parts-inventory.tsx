import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Car, Truck, Wrench } from "lucide-react"

export function PartsInventory() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">Comprehensive Parts Inventory</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We supply genuine OEM and high-quality aftermarket parts for all major Japanese vehicle brands
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Car Parts */}
          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Car className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Car Parts</CardTitle>
                  <CardDescription>Passenger vehicles & sedans</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-3 font-semibold text-primary">Engine Components</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Complete engines & engine blocks</li>
                    <li>• Cylinder heads & gaskets</li>
                    <li>• Pistons, rings & bearings</li>
                    <li>• Crankshafts & camshafts</li>
                    <li>• Timing belts & chains</li>
                    <li>• Oil pumps & water pumps</li>
                    <li>• Turbochargers & superchargers</li>
                    <li>• Fuel injectors & pumps</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Transmission & Drivetrain</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Manual & automatic transmissions</li>
                    <li>• Clutch kits & flywheels</li>
                    <li>• Drive shafts & axles</li>
                    <li>• Differential assemblies</li>
                    <li>• CV joints & boots</li>
                    <li>• Transfer cases (4WD/AWD)</li>
                    <li>• Transmission mounts</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Electrical & Electronics</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• ECU & engine computers</li>
                    <li>• Alternators & starters</li>
                    <li>• Wiring harnesses</li>
                    <li>• Sensors (O2, MAF, ABS, etc.)</li>
                    <li>• Ignition coils & spark plugs</li>
                    <li>• Headlights & tail lights</li>
                    <li>• Audio systems & navigation</li>
                    <li>• Power window motors</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Suspension & Steering</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Shock absorbers & struts</li>
                    <li>• Coil springs & leaf springs</li>
                    <li>• Control arms & ball joints</li>
                    <li>• Steering racks & pumps</li>
                    <li>• Tie rod ends & bushings</li>
                    <li>• Sway bars & links</li>
                    <li>• Wheel bearings & hubs</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Braking System</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Brake calipers & rotors</li>
                    <li>• Brake pads & shoes</li>
                    <li>• Master cylinders & boosters</li>
                    <li>• ABS modules & sensors</li>
                    <li>• Brake lines & hoses</li>
                    <li>• Parking brake components</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Body & Interior</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Doors, hoods & fenders</li>
                    <li>• Bumpers & grilles</li>
                    <li>• Mirrors & glass</li>
                    <li>• Seats & seat belts</li>
                    <li>• Dashboard & trim panels</li>
                    <li>• Air conditioning systems</li>
                    <li>• Radiators & cooling fans</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Truck & Heavy Equipment Parts */}
          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Truck & Heavy Equipment Parts</CardTitle>
                  <CardDescription>Commercial vehicles & machinery</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-3 font-semibold text-primary">Heavy-Duty Engine Parts</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Diesel engines (4-cylinder to V8)</li>
                    <li>• Turbochargers & intercoolers</li>
                    <li>• Fuel injection systems</li>
                    <li>• Heavy-duty air filters</li>
                    <li>• Oil coolers & radiators</li>
                    <li>• Exhaust manifolds & DPF</li>
                    <li>• Engine mounts & brackets</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Transmission & Powertrain</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Heavy-duty transmissions</li>
                    <li>• Clutch assemblies (single/dual)</li>
                    <li>• Drive shafts & U-joints</li>
                    <li>• Rear axle assemblies</li>
                    <li>• Differential gears</li>
                    <li>• PTO (Power Take-Off) units</li>
                    <li>• Propeller shafts</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Hydraulic Systems</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Hydraulic pumps & motors</li>
                    <li>• Hydraulic cylinders</li>
                    <li>• Control valves & manifolds</li>
                    <li>• Hydraulic hoses & fittings</li>
                    <li>• Hydraulic filters & tanks</li>
                    <li>• Lift gate components</li>
                    <li>• Dump truck hydraulics</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Chassis & Suspension</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Air suspension systems</li>
                    <li>• Leaf spring assemblies</li>
                    <li>• Shock absorbers (heavy-duty)</li>
                    <li>• King pins & bushings</li>
                    <li>• Frame rails & crossmembers</li>
                    <li>• Fifth wheel assemblies</li>
                    <li>• Trailer hitches & couplers</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Braking & Safety</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Air brake systems & compressors</li>
                    <li>• Brake chambers & slack adjusters</li>
                    <li>• ABS modules (commercial)</li>
                    <li>• Brake drums & shoes</li>
                    <li>• Air dryers & valves</li>
                    <li>• Trailer brake controllers</li>
                    <li>• Emergency brake systems</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Cab & Body Components</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Cab assemblies & doors</li>
                    <li>• Cargo bed components</li>
                    <li>• Bumpers & grille guards</li>
                    <li>• Mirrors & lighting systems</li>
                    <li>• HVAC systems (heavy-duty)</li>
                    <li>• Seats & interior trim</li>
                    <li>• Toolboxes & storage</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Heavy Equipment Parts</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Excavator components</li>
                    <li>• Bulldozer track systems</li>
                    <li>• Loader bucket assemblies</li>
                    <li>• Crane boom sections</li>
                    <li>• Forklift masts & forks</li>
                    <li>• Undercarriage parts</li>
                    <li>• Hydraulic breakers & attachments</li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-primary">Electrical Systems</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Heavy-duty alternators</li>
                    <li>• Starter motors (24V systems)</li>
                    <li>• Battery systems & cables</li>
                    <li>• Wiring harnesses</li>
                    <li>• Lighting systems (LED/Halogen)</li>
                    <li>• Sensors & switches</li>
                    <li>• Instrument clusters</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="py-8">
              <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 md:flex-row md:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Wrench className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-semibold">Can't Find What You Need?</h3>
                    <p className="text-sm text-muted-foreground">
                      We have access to thousands more parts not listed here
                    </p>
                  </div>
                </div>
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Request Custom Quote
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
