import { SaveIcon, XIcon } from "lucide-react"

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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const states = [
  { value: "CA", label: "CALIFORNIA" },
  { value: "NY", label: "NEW YORK" },
  { value: "TX", label: "TEXAS" },
  { value: "FL", label: "FLORIDA" },
  { value: "WA", label: "WASHINGTON" },
  { value: "OR", label: "OREGON" },
  { value: "CO", label: "COLORADO" },
  { value: "IL", label: "ILLINOIS" },
]

const countries = [
  { value: "USA", label: "United States" },
  { value: "CAN", label: "Canada" },
  { value: "GBR", label: "United Kingdom" },
  { value: "AUS", label: "Australia" },
  { value: "DEU", label: "Germany" },
  { value: "FRA", label: "France" },
  { value: "JPN", label: "Japan" },
]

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
              <Select defaultValue="CA">
                <SelectTrigger id="state" className="w-full">
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {states.map((state) => (
                      <SelectItem key={state.value} value={state.value}>
                        {state.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <div className="flex gap-4">
            <Field className="min-w-0 flex-1">
              <FieldLabel htmlFor="zip">ZIP Code</FieldLabel>
              <Input id="zip" placeholder="94102" />
            </Field>
            <Field className="min-w-0 flex-1">
              <FieldLabel htmlFor="country">Country</FieldLabel>
              <Select defaultValue="USA">
                <SelectTrigger id="country" className="w-full">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {countries.map((country) => (
                      <SelectItem key={country.value} value={country.value}>
                        {country.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </div>
        </FieldGroup>
      </CardContent>
      <CardFooter className="justify-between">
        <Button variant="outline">Cancel</Button>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" aria-label="Close">
            <XIcon />
          </Button>
          <Button>
            <SaveIcon data-icon="inline-start" />
            Save Address
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
