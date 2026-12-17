namespace CA3_app.Models
{
    // Class for a fishing place - its name and where it is on the map
    public class FishingSpot
    {
        public string Name { get; set; }

        // map position, kept as text and goes into the web address for the API call
        public string Latitude { get; set; }
        public string Longitude { get; set; }

        // constructor - makes a new spot from a name and a map position
        public FishingSpot(string name, string latitude, string longitude)
        {
            this.Name = name;
            this.Latitude = latitude;
            this.Longitude = longitude;
        }
    }

    public class FishingSpots
    {
        // the list of popular fishing places around Dublin (based on a search) - this fills the dropdown and gives the map position for the API call
        public static List<FishingSpot> All = new List<FishingSpot>()
        {
            new FishingSpot("Howth Harbour", "53.3932", "-6.0667"),
            new FishingSpot("Dún Laoghaire Harbour", "53.2951", "-6.1303"),
            new FishingSpot("Great South Wall (Poolbeg)", "53.3422", "-6.1513"),
            new FishingSpot("Skerries Harbour", "53.5848", "-6.1065"),
            new FishingSpot("River Liffey, Islandbridge", "53.3472", "-6.3083"),
            new FishingSpot("Bohernabreena Reservoir", "53.2330", "-6.3563"),
            new FishingSpot("Blessington Lakes", "53.1233", "-6.5058"),
        };
    }
}