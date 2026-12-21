# Project report and log

## Report

**Title.** Marketing portfolio for Disha Kulmeti.

**Abstract.** A one-page portfolio site for a digital marketer, built from an approved visual design so that the
client's details can be added in one file.

**Objectives.** Show her work clearly, make contact easy, stay cheap to host and simple to update.

**Method.** The design was split into section components, with content separated into a typed file. Behaviour that can
go wrong (placeholders, filter, enquiry email) sits in tested functions. See [ARCHITECTURE](ARCHITECTURE.md).

**Status.** Real text filled in; Instagram link and project images open. Not deployed.

**Future scope.** Real content and photos, domain, form service, social sharing image.

## Log

### 2026-12-22

- Filled in the client's details from her CV. Date of birth, phone number and school marks were left out on purpose.
- Projects now show role, work and dates; an outcome box appears only when there is a confirmed result.
- Hid the packages section, because there are no real packages or prices yet.
- Built the template from the pink scrapbook design. The cream editorial design was the alternative.
- The design's sample brands, results, prices and follower counts were left out: they are not the client's real
  figures. Marked placeholders take their place.
- The design's form showed "Request received" without sending anything. It now opens a prefilled email instead.
- Fixed the project dialog closing itself in development: its cleanup called `close()`, which counted as a dismissal.
- The client's CV is kept out of the repository because the repository is public.
