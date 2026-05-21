import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function ShippingAddressForm() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Shipping Address</CardTitle>
        <CardDescription>Where should we deliver?</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="street">Street address</FieldLabel>
            <Input id="street" placeholder="123 Main Street" />
          </Field>
          <Field>
            <FieldLabel htmlFor="apt">Apt / Suite</FieldLabel>
            <Input id="apt" placeholder="Apt 4B" />
          </Field>
          <div className="flex gap-4">
            <Field className="min-w-0 flex-1">
              <FieldLabel htmlFor="city">City</FieldLabel>
              <Input id="city" placeholder="San Francisco" />
            </Field>
            <Field className="min-w-0 flex-1">
              <FieldLabel htmlFor="state">State</FieldLabel>
              <Input id="state" placeholder="California" />
            </Field>
          </div>
          <div className="flex gap-4">
            <Field className="min-w-0 flex-1">
              <FieldLabel htmlFor="zip">ZIP Code</FieldLabel>
              <Input id="zip" placeholder="94102" />
            </Field>
            <Field className="min-w-0 flex-1">
              <FieldLabel htmlFor="country">Country</FieldLabel>
              <Input id="country" placeholder="United States" />
            </Field>
          </div>
        </FieldGroup>
      </CardContent>
      <CardFooter className="justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Save Address</Button>
      </CardFooter>
    </Card>
  )
}
