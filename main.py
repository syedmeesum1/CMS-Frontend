import phonenumbers
from phonenumbers import geocoder, carrier, timezone
import folium

# Phone number with country code
number = "+923001234567"

# Parse number
parsed_number = phonenumbers.parse(number)

# Get info
country = geocoder.description_for_number(parsed_number, "en")
sim_carrier = carrier.name_for_number(parsed_number, "en")
time_zones = timezone.time_zones_for_number(parsed_number)

print("Country/Region:", country)
print("Carrier:", sim_carrier)
print("Time Zone(s):", time_zones)

# Approx location (sirf country level)
location_map = folium.Map(location=[30.3753, 69.3451], zoom_start=5)  # Pakistan lat/lon example
folium.Marker(
    location=[30.3753, 69.3451],
    popup=f"Number: {number}\nCarrier: {sim_carrier}\nRegion: {country}",
    tooltip="Phone Info"
).add_to(location_map)

# Save map to HTML file
location_map.save("phone_location.html")
print("Map saved as phone_location.html (open in browser)")
