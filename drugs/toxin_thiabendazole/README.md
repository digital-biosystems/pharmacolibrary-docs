<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Thiabendazole&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Thiabendazole_Bauer1982_reference&quot;,&quot;label&quot;:&quot;Bauer_1982_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_thiabendazole/Thiabendazole_Bauer1982_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Thiabendazole_Ekman2014_reference&quot;,&quot;label&quot;:&quot;Ekman_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_thiabendazole/Thiabendazole_Ekman2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Thiabendazole

- **generic name:** Thiabendazole
- **T3DB:** [T3D3931](http://www.t3db.ca/toxins/T3D3931) · **DrugBank:** [DB00730](https://go.drugbank.com/drugs/DB00730) · **PubChem:** [CID 5430](https://pubchem.ncbi.nlm.nih.gov/compound/5430)
- **groups:** approved, vet_approved, withdrawn

## About

Thiabendazole is a fungicide and parasiticide. It is used primarily to control mold, blight, and other fungally caused diseases in fruits (e.g. oranges) and vegetables; it is also used as a prophylactic treatment for Dutch elm disease. As an antiparasitic, it is able to control roundworms (such as those causing strongyloidiasis), hookworms, and other helminth species which attack wild animals, livestock and humans.

- **Category:** Drug, Pesticide, Household Toxin, Food Toxin, Synthetic Toxin
- **Route of exposure:** rapidly absorbed and peak plasma concentration is reached within 1 to 2 hours after the oral administration of a suspension. Some systemic absorption may occur from topical preparations applied to the skin.
- **Sources and uses:** For the treatment of strongyloidiasis (threadworm), cutaneous larva migrans (creeping eruption), visceral larva migrans, and trichinosis.
- **Mechanism of toxicity:** The precise mode of action of thiabendazole on the parasite is unknown, but it most likely inhibits the helminth-specific enzyme fumarate reductase.
- **Acute toxicity:** The oral LD 50 is 3.6 g/kg, 3.1 g/kg and 3.8 g/kg in the mouse, rat, and rabbit respectively.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3931">T3DB T3D3931</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 148-79-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:45979">ChEBI 45979</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| Thiabendazole | parent | 201.247 | C10H7N3S | PubChem | [5430](https://pubchem.ncbi.nlm.nih.gov/compound/5430) | Bauer_1982, Ekman_2014, Hardee_1987 |
| 5-OH metabolite (5-hydroxythiabendazole, 5-hydroxy thiabendazole) | metabolite | 217.246 | C10H7N3OS | PubChem | [108227](https://pubchem.ncbi.nlm.nih.gov/compound/108227) | Bauer_1982, Ekman_2014, Hardee_1987 |
| Thiabendazole glucuronide ester | metabolite | — (mass units only) | — | — | — | — |
| Thiabendazole sulfate ester | metabolite | — (mass units only) | — | — | — | — |

## Start here

> **Bauer_1982_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> anephric female patient undergoing hemodialysis and hemoperfusion, n = 1. [Run it in the simulator](drugs/toxin_thiabendazole/Thiabendazole_Bauer1982_reference.md?tab=Simulation) · [record](drugs/toxin_thiabendazole/Thiabendazole_Bauer1982_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Bauer_1982_reference](drugs/toxin_thiabendazole/Thiabendazole_Bauer1982_reference.md) | ▶ model + simulator | 1-compartment, IV | 3 | Bauer LA et al., The pharmacokinetics of thiabendazole a…, Journal of clinical pharmac… (1982) | [10.1002/j.1552-4604.1982.tb02674.x](https://doi.org/10.1002/j.1552-4604.1982.tb02674.x) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q91 — no SI value to build from</sub> | [Ekman_2014_reference](drugs/toxin_thiabendazole/Thiabendazole_Ekman2014_reference.md) | ▶ model + simulator | retention, 1 pool | 2 | Ekman E et al., Determination of 5-hydroxythiabendazole…, Journal of chromatography.… (2014) | [10.1016/j.jchromb.2014.10.003](https://doi.org/10.1016/j.jchromb.2014.10.003) |
| <span class="pk-rf" hidden data-species="horse" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Hardee_1987_reference](drugs/toxin_thiabendazole/Thiabendazole_Hardee1987_reference.md) | — | 1-compartment (no model) | 1 | Hardee GE et al., HPLC determination and pharmacokinetics…, Research in veterinary scie… (1987) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">sheep</span> | [Amarante_1997_larval_development](drugs/toxin_thiabendazole/pd_Amarante_1997_larval_development.md) | larval development ← thiabendazole (TBZ) · inhibition effect | — | Amarante AF et al., Evaluation of a larval development assa…, International journal for p… (1997) | [10.1016/s0020-7519(96)00183-x](https://doi.org/10.1016/s0020-7519(96)00183-x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">other animal</span> | [Demeler_2010_LDT](drugs/toxin_thiabendazole/pd_Demeler_2010_LDT.md) | larval development ← thiabendazole · direct sigmoid Emax (Hill) effect | — | Demeler J et al., Adaptation and evaluation of three diff…, Veterinary parasitology (2010) | [10.1016/j.vetpar.2010.01.032](https://doi.org/10.1016/j.vetpar.2010.01.032) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">other animal</span> | [Dobson_1987_egg_hatch_assay](drugs/toxin_thiabendazole/pd_Dobson_1987_egg_hatch_assay.md) | egg-hatch assay ← thiabendazole · model not identified | — | Dobson RJ et al., A genetic model describing the evolutio…, IMA journal of mathematics… (1987) | [10.1093/imammb/4.4.279](https://doi.org/10.1093/imammb/4.4.279) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">other animal</span> | [Hubert_1992_microlarval_development](drugs/toxin_thiabendazole/pd_Hubert_1992_microlarval_development.md) | microlarval development ← thiabendazole · inhibition effect | — | Hubert J et al., A microlarval development assay for the…, The Veterinary record (1992) | [10.1136/vr.130.20.442](https://doi.org/10.1136/vr.130.20.442) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">other animal</span> | [Johny_2008_pathogen_spore_counts](drugs/toxin_thiabendazole/pd_Johny_2008_pathogen_spore_counts.md) | pathogen spore counts ← thiabendazole · inhibition effect | — | Johny S et al., Effect of four antimicrobials against a…, Parasitology international (2008) | [10.1016/j.parint.2008.03.002](https://doi.org/10.1016/j.parint.2008.03.002) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">other animal</span> | [Lind_2005_larval_development](drugs/toxin_thiabendazole/pd_Lind_2005_larval_development.md) | larval development ← thiabendazole · inhibition effect | — | Lind EO et al., Larval development assay for detection…, Veterinary parasitology (2005) | [10.1016/j.vetpar.2004.11.029](https://doi.org/10.1016/j.vetpar.2004.11.029) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Luffau_1982_mortality_of_adult_worms](drugs/toxin_thiabendazole/pd_Luffau_1982_mortality_of_adult_worms.md) | mortality of adult worms ← thiabendazole · direct log-linear effect | — | Luffau G et al., [Biological assay of anthelmintic drugs…, Annales de recherches veter… (1982) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">sheep</span> | [Maingi_1991_egg_hatching](drugs/toxin_thiabendazole/pd_Maingi_1991_egg_hatching.md) | egg hatching ← thiabendazole · inhibition effect | — | Maingi N, Resistance to thiabendazole, fenbendazo…, Veterinary parasitology (1991) | [10.1016/0304-4017(91)90045-w](https://doi.org/10.1016/0304-4017(91)90045-w) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">other animal</span> | [Nchu_2011_egg_hatch_inhibition](drugs/toxin_thiabendazole/pd_Nchu_2011_egg_hatch_inhibition.md) | egg hatch inhibition ← thiabendazole · inhibition effect | — | Nchu F et al., Anthelmintic and cytotoxic activities o…, Veterinary parasitology (2011) | [10.1016/j.vetpar.2011.06.017](https://doi.org/10.1016/j.vetpar.2011.06.017) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Peters_2001_percent_fungal_inhibition](drugs/toxin_thiabendazole/pd_Peters_2001_percent_fungal_inhibition.md) | percent fungal inhibition ← thiabendazole · direct log-linear effect | — | Peters RD et al., First Report of Thiabendazole-Resistant…, Plant disease (2001) | [10.1094/PDIS.2001.85.9.1030A](https://doi.org/10.1094/PDIS.2001.85.9.1030A) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">sheep</span> | [Swarnkar_1999_EHA](drugs/toxin_thiabendazole/pd_Swarnkar_1999_EHA.md) | egg hatch ← thiabendazole · inhibition effect | — | Swarnkar CP et al., Further studies on anthelmintic resista…, Veterinary parasitology (1999) | [10.1016/s0304-4017(98)00265-9](https://doi.org/10.1016/s0304-4017(98)00265-9) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Barrón-Bravo_2020_LMA](drugs/toxin_thiabendazole/pd_Barr_n_Bravo_2020_LMA.md) | larval motility ← thiabendazole · categorical (graded) response model | — | Barrón-Bravo OG et al., Susceptibility of entomopathogenic nema…, Chemosphere (2020) | [10.1016/j.chemosphere.2020.126658](https://doi.org/10.1016/j.chemosphere.2020.126658) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (goat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">goat</span> | [Mickiewicz_2017_percentage_of_unhatched_eggs](drugs/toxin_thiabendazole/pd_Mickiewicz_2017_percentage_of_unhatched_eggs.md) | percentage of unhatched eggs ← thiabendazole (TBZ) · categorical (graded) response model | — | Mickiewicz M et al., The first reported case of resistance o…, Annals of parasitology (2017) | [10.17420/ap6304.118](https://doi.org/10.17420/ap6304.118) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Ogata_1984_reduction_deformity_of_limbs](drugs/toxin_thiabendazole/pd_Ogata_1984_reduction_deformity_of_limbs.md) | reduction deformity of limbs ← thiabendazole · categorical (graded) response model | — | Ogata A et al., Teratogenicity of thiabendazole in ICR…, Food and chemical toxicolog… (1984) | [10.1016/0278-6915(84)90220-5](https://doi.org/10.1016/0278-6915(84)90220-5) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Ogata_1984_skeletal_fusion](drugs/toxin_thiabendazole/pd_Ogata_1984_skeletal_fusion.md) | skeletal fusion ← thiabendazole · categorical (graded) response model | — | Ogata A et al., Teratogenicity of thiabendazole in ICR…, Food and chemical toxicolog… (1984) | [10.1016/0278-6915(84)90220-5](https://doi.org/10.1016/0278-6915(84)90220-5) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">horse</span> | [Tandon_2004_larval_development](drugs/toxin_thiabendazole/pd_Tandon_2004_larval_development.md) | larval development ← thiabendazole (TBZ) · categorical (graded) response model | — | Tandon R et al., Evaluation of a larval development assa…, Veterinary parasitology (2004) | [10.1016/j.vetpar.2003.09.016](https://doi.org/10.1016/j.vetpar.2003.09.016) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">horse</span> | [Drogemuller_2004_egg_hatch](drugs/toxin_thiabendazole/pd_Drogemuller_2004_egg_hatch.md) | egg hatch ← thiabendazole (TBZ) · inhibition effect | — | Drogemuller M et al., Effect of repeated benzimidazole treatm…, Veterinary parasitology (2004) | [10.1016/j.vetpar.2004.06.019](https://doi.org/10.1016/j.vetpar.2004.06.019) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> <span class="pk-badge pk-badge--species" title="Animal study (goat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">goat</span> | **β-tubulin isotype 1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Babják_2021](drugs/toxin_thiabendazole/pgx_Babj_k_2021_tubulin_isotype_1_Q100.md) | Babják M et al., Does the in vitro egg hatch test predic…, Parasite (Paris, France) (2021) | [10.1051/parasite/2021059](https://doi.org/10.1051/parasite/2021059) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">other animal</span> | **CYP-35D1** | `Q51` · kmet | metabolism | [Collins_2025](drugs/toxin_thiabendazole/pgx_Collins_2025_CYP_35D1_Q51.md) | Collins JB et al., Naturally occurring variation in a cyto…, PLoS pathogens (2025) | [10.1371/journal.ppat.1012602](https://doi.org/10.1371/journal.ppat.1012602) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">other organism</span> | **catA (acrA)** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | formation | [Garcia_2002](drugs/toxin_thiabendazole/pgx_Garcia_2002_catA_acrA_Q100.md) | Garcia MXU et al., Methanol and acriflavine resistance in…, Microbiology (Reading, Engl… (2002) | [10.1099/00221287-148-1-333](https://doi.org/10.1099/00221287-148-1-333) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=thiabendazole).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | skin | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP1A2` inhibitor/substrate | DrugBank actor |
| metabolism | lung | `CYP1A1` inducer | DrugBank actor |
| metabolism | small intestine | `CYP1A1` inducer | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CATA (ACRA) (formation), CYP-35D1 (metabolism), Β-TUBULIN ISOTYPE 1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-05 21:28 | 17:06 | 2/1/0 | 16/1/0 | 0/0/3 | 271,737/65,234 | openai / gpt-6-luna | 12 | 2/9 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 146 matched, 111 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 3  ·  extracted 1  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_15 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bauer_1982.pdf` | Bauer LA et al., The pharmacokinetics of thiabendazole a…, Journal of clinical pharmac… (1982) | popPK | 10 | [10.1002/j.1552-4604.1982.tb02674.x](https://doi.org/10.1002/j.1552-4604.1982.tb02674.x) | [7050189](https://pubmed.ncbi.nlm.nih.gov/7050189) | Reports numeric thiabendazole half-life, volume of distribution, and clearance in an anephric patient. |
| `Ekman_2014.pdf` | Ekman E et al., Determination of 5-hydroxythiabendazole…, Journal of chromatography.… (2014) | popPK | 10 | [10.1016/j.jchromb.2014.10.003](https://doi.org/10.1016/j.jchromb.2014.10.003) | [25464096](https://pubmed.ncbi.nlm.nih.gov/25464096) | Human oral and dermal exposure studies report numeric elimination half-lives and urinary recovery for thiabendazole. |
| `Hardee_1987.pdf` | Hardee GE et al., HPLC determination and pharmacokinetics…, Research in veterinary scie… (1987) | popPK | 10 |  | [3628977](https://pubmed.ncbi.nlm.nih.gov/3628977) | Numeric pharmacokinetic parameters for thiabendazole and its metabolite are reported in the evidence. |
| `Achenbach_2022.pdf` | Achenbach JC et al., Evaluation of the Uptake, Metabolism, a…, Toxicological sciences : an… (2022) | popPK | 9 | [10.1093/toxsci/kfac102](https://doi.org/10.1093/toxsci/kfac102) | [36155823](https://pubmed.ncbi.nlm.nih.gov/36155823) | Thiabendazole toxicokinetics were studied, but no numeric values are present in the provided evidence. |
| `Galtier_1994.pdf` | Galtier P et al., Fasciola hepatica: mebendazole and thia…, Experimental parasitology (1994) | popPK | 9 | [10.1006/expr.1994.1076](https://doi.org/10.1006/expr.1994.1076) | [7914496](https://pubmed.ncbi.nlm.nih.gov/7914496) | This sheep pharmacokinetic study examines thiabendazole, but no numeric kinetic values are included in the evidence. |
| `Hakk_2016.pdf` | Hakk H et al., Distribution of Animal Drugs between Sk…, Journal of agricultural and… (2016) | popPK | 8 | [10.1021/acs.jafc.5b04726](https://doi.org/10.1021/acs.jafc.5b04726) | [26652058](https://pubmed.ncbi.nlm.nih.gov/26652058) | The paper reports that approximately 80% of thiabendazole radioactivity distributed into skim milk, and this value is present in the evidence. |
| `Li_2003.pdf` | Li XQ et al., Identification of human cytochrome P(45…, European journal of clinica… (2003) | popPK | 8 | [10.1007/s00228-003-0636-9](https://doi.org/10.1007/s00228-003-0636-9) | [12920490](https://pubmed.ncbi.nlm.nih.gov/12920490) | Thiabendazole is classified as high clearance from in vitro data, but its actual numerical values are not shown. |
| `Carbonell_2000.pdf` | Carbonell G et al., Rapid and cost-effective multiparameter…, The Science of the total en… (2000) | pd | 4 | [10.1016/s0048-9697(99)00486-6](https://doi.org/10.1016/s0048-9697(99)00486-6) | [10803543](https://www.ncbi.nlm.nih.gov/pubmed/10803543) | metadata signals extractable PD data (EC50) |
| `Demeler_2010.pdf` | Demeler J et al., Adaptation and evaluation of three diff…, Veterinary parasitology (2010) | pd | 4 | [10.1016/j.vetpar.2010.01.032](https://doi.org/10.1016/j.vetpar.2010.01.032) | [20189310](https://www.ncbi.nlm.nih.gov/pubmed/20189310) | metadata signals extractable PD data (sigmoid) |
| `Douch_1994.pdf` | Douch PG et al., The effects of anthelmintics on ovine l…, International journal for p… (1994) | pd | 4 | [10.1016/0020-7519(94)90078-7](https://doi.org/10.1016/0020-7519(94)90078-7) | [8070948](https://www.ncbi.nlm.nih.gov/pubmed/8070948) | metadata signals extractable PD data (sigmoid) |
| `Bapiro_2005.pdf` | Bapiro TE et al., Artemisinin and thiabendazole are poten…, European journal of clinica… (2005) | pgx | 7 | [10.1007/s00228-005-0037-3](https://doi.org/10.1007/s00228-005-0037-3) | [16261361](https://www.ncbi.nlm.nih.gov/pubmed/16261361) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Coulet_2000.pdf` | Coulet M et al., Evidence for cytochrome P4501A2-mediate…, Chemico-biological interact… (2000) | pgx | 7 | [10.1016/s0009-2797(00)00167-8](https://doi.org/10.1016/s0009-2797(00)00167-8) | [10936227](https://www.ncbi.nlm.nih.gov/pubmed/10936227) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |
| `Thelingwani_2009.pdf` | Thelingwani RS et al., In vitro and in silico identification a…, Drug metabolism and disposi… (2009) | pgx | 7 | [10.1124/dmd.108.024604](https://doi.org/10.1124/dmd.108.024604) | [19299526](https://www.ncbi.nlm.nih.gov/pubmed/19299526) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Wang_2009.pdf` | Wang B et al., Synthetic and natural compounds that in…, Current medicinal chemistry (2009) | pgx | 7 | [10.2174/092986709789378198](https://doi.org/10.2174/092986709789378198) | [19754423](https://www.ncbi.nlm.nih.gov/pubmed/19754423) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Álvarez-Fernández_2024.pdf` | Álvarez-Fernández L et al., The ABCG2 protein in vitro transports t…, Environmental toxicology an… (2024) | pgx | 5 | [10.1016/j.etap.2024.104421](https://doi.org/10.1016/j.etap.2024.104421) | [38493880](https://www.ncbi.nlm.nih.gov/pubmed/38493880) | metadata signals extractable PGX data (ABCG2) |

<sub>queue written 2026-12-05 21:21 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Achenbach_2022 | relevant | 9 | 0 | Thiabendazole toxicokinetics were studied, but no numeric values are present in the provided evidence. |
| PGx | Bapiro_2001 | not_relevant | 0 | 0 | The study measures thiabendazole’s in vitro CYP1A2 inhibition, not a genotype- or phenotype-dependent PK/PD effect. |
| popPK | Bapiro_2005 | irrelevant | 1 | 0 | Thiabendazole is administered as a CYP1A2 inhibitor, but no numeric toxicokinetic parameters for thiabendazole are reported. |
| PGx | Bapiro_2005 | not_relevant | 0 | 0 | The study reports thiabendazole-mediated CYP1A2 inhibition and a drug interaction, but no gene variant, genotype, or phenotype effect. |
| popPK | Barrón-Bravo_2020 | irrelevant | 0 | 0 | The study tests nematode susceptibility and reports no toxicokinetic parameters or numeric thiabendazole LC50 values. |
| popPK | Baudin_2025 | irrelevant | 2 | 8 | Numeric soil sorption and degradation values are provided, but these are environmental fate parameters, not toxicokinetic parameters. |
| popPK | Bentzel_2007 | irrelevant | 0 | 0 | Thiabendazole is a treatment comparator, and egg-clearance times are not toxicokinetic parameters. |
| popPK | Bocato_2016 | irrelevant | 0 | 0 | The paper concerns tetrabenazine, not thiabendazole, and reports no thiabendazole kinetic values. |
| popPK | Bregani_2007 | irrelevant | 0 | 0 | Thiabendazole is a treatment, but no toxicokinetic parameters or numeric values are reported. |
| popPK | Britt_1986 | irrelevant | 0 | 0 | Thiabendazole is tested for anthelmintic efficacy, but no toxicokinetic parameters or numeric kinetic values are reported. |
| PGx | Coulet_1998 | not_relevant | 0 | 0 | The study identifies CYP1A2 involvement in thiabendazole metabolism in vitro but does not report a genetic variant, genotype, or phenotype effect on a PK or PD parameter. |
| PGx | Coulet_2000 | not_relevant | 0 | 0 | The study examines CYP1A2-mediated metabolism in cells but does not report a gene variant, genotype, or phenotype effect on a thiabendazole PK/PD parameter. |
| popPK | De_2014 | irrelevant | 0 | 0 | Thiabendazole is mentioned only as a treatment with side effects, with no kinetic parameters reported. |
| PGx | Diani-Moore_2006 | not_relevant | 0 | 0 | Reports enzyme induction by thiabendazole, not an effect of a genetic variant, genotype, or phenotype on its PK or PD. |
| popPK | Drudge_1990 | irrelevant | 0 | 0 | The study reports anthelmintic efficacy and egg counts, not thiabendazole toxicokinetic parameters. |
| popPK | Galtier_1994 | relevant | 9 | 0 | This sheep pharmacokinetic study examines thiabendazole, but no numeric kinetic values are included in the evidence. |
| popPK | Georgi_1976 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Groten_2000 | irrelevant | 0 | 0 | Thiabendazole is only discussed in a review of possible joint effects, with no quantitative toxicokinetic values reported. |
| popPK | Guay_2010 | irrelevant | 0 | 0 | This review concerns tetrabenazine, not thiabendazole, and reports no thiabendazole kinetic values. |
| popPK | Hyland_2019 | irrelevant | 0 | 0 | Thiabendazole was not detected, and the study reports no toxicokinetic parameters for it. |
| PGx | Kaschny_2015 | not_relevant | 0 | 0 | Pgp-9 expression did not increase thiabendazole resistance, and the paper reports no genotype-associated PK/PD parameter effect. |
| popPK | Kaur_2016 | irrelevant | 0 | 0 | This review concerns tetrabenazine, not thiabendazole, and reports no thiabendazole kinetic values. |
| popPK | Kawalek_1990 | irrelevant | 0 | 0 | Thiabendazole is a treatment affecting other drugs’ clearance, with no thiabendazole toxicokinetic parameters reported. |
| popPK | Li_2003 | relevant | 8 | 1 | Thiabendazole is classified as high clearance from in vitro data, but its actual numerical values are not shown. |
| popPK | Li_2025 | irrelevant | 0 | 0 | This paper studies tetrabenazine, not thiabendazole, and provides no numeric thiabendazole values. |
| popPK | Luffau_1982 | irrelevant | 0 | 0 | The numeric values are anthelmintic efficacy doses, not toxicokinetic parameters. |
| PGx | Lungu-Mitea_2026 | not_relevant | 0 | 0 | The paper reports molecular docking of thiabendazole to human and zebrafish receptors, not a gene-variant effect on a pharmacokinetic or pharmacodynamic parameter of the drug. |
| popPK | Mantovani_1993 | irrelevant | 1 | 0 | This review mentions thiabendazole but reports no quantitative toxicokinetic parameters or values. |
| PGx | McKean_2026 | not_relevant | 0 | 0 | The F167Y variant was not associated with increased resistance to thiabendazole, and no thiabendazole PK/PD parameter was reported. |
| popPK | Mehvar_1987 | irrelevant | 0 | 0 | The paper reports tetrabenazine kinetics, not thiabendazole; no thiabendazole values are provided. |
| popPK | Mickiewicz_2017 | irrelevant | 0 | 0 | Thiabendazole is used only in an egg hatch resistance assay, with no toxicokinetic parameters reported. |
| popPK | Misra_1981 | irrelevant | 0 | 0 | The paper reports anthelmintic efficacy, not quantitative toxicokinetic parameters for thiabendazole. |
| PGx | Mohammedsalih_2020 | not_relevant | 0 | 0 | The paper reports parasite resistance variants and population-level thiabendazole EC50 values, but does not relate genotype to a change in that pharmacodynamic parameter. |
| popPK | Norén_2020 | irrelevant | 1 | 0 | This human biomonitoring study reports an OH-TBZ exposure trend, not a toxicokinetic parameter for thiabendazole. |
| popPK | Ogata_1984 | irrelevant | 0 | 0 | The paper reports teratogenic outcomes and effective doses, but no toxicokinetic parameters. |
| popPK | Paleacu_2007 | irrelevant | 0 | 0 | This review reports tetrabenazine, not thiabendazole; its numeric kinetic values are for the wrong substance. |
| popPK | Peters_2001 | irrelevant | 0 | 0 | Reports in-vitro fungal growth-inhibition EC50 values, not toxicokinetic parameters for thiabendazole. |
| PGx | Price_2004 | not_relevant | 0 | 0 | The study examines enzyme induction by thiabendazole in rats, not how a genetic variant or phenotype affects a thiabendazole PK or PD parameter. |
| PGx | Price_2008 | not_relevant | 0 | 0 | The study examines thiabendazole-induced CYP expression in hepatocytes, not a genetic variant, genotype, or phenotype affecting thiabendazole PK or PD. |
| popPK | Raffo_2008 | irrelevant | 0 | 0 | The paper studies tetrabenazine and reports no toxicokinetic parameters for thiabendazole. |
| popPK | Rath_2019 | irrelevant | 1 | 10 | The numeric thiabendazole range (9–58) is for soil sorption, not toxicokinetics. |
| popPK | Redig_1985 | irrelevant | 1 | 0 | Thiabendazole was administered, but no quantitative kinetic parameters or numeric plasma concentrations are reported in the evidence. |
| PGx | Rey-Grobellet_1996 | not_relevant | 0 | 0 | The study examines thiabendazole-induced CYP expression in rabbit hepatocytes, not how genetic variation affects a thiabendazole PK or PD parameter. |
| PGx | Rey-Grobellet_1996_2 | not_relevant | 0 | 0 | The study examines enzyme induction and inhibition in rabbit liver microsomes, not effects of a gene variant, genotype, or phenotype on thiabendazole PK/PD. |
| popPK | Schneider_1990 | irrelevant | 0 | 0 | The kinetic parameters are for theophylline, not thiabendazole, and no numeric thiabendazole values are reported. |
| popPK | Stark_2014 | irrelevant | 0 | 0 | The paper reports an in vitro minimum lethal concentration for thiabendazole, not a toxicokinetic parameter. |
| PGx | Stierum_2008 | not_relevant | 0 | 0 | Reports gene-expression changes induced by thiabendazole, not effects of genetic variants on its PK or PD parameters. |
| popPK | Sugar_1980 | irrelevant | 1 | 0 | The report discusses a possible effect of thiabendazole on theophylline clearance but provides no quantitative thiabendazole kinetic values. |
| popPK | Tabacof_1991 | irrelevant | 0 | 0 | Thiabendazole is mentioned only as treatment; no quantitative toxicokinetic parameters are reported. |
| PGx | Thelingwani_2009 | not_relevant | 0 | 0 | The paper reports in vitro CYP1A2 inhibition and drug–drug interaction simulations, not effects of a gene variant, genotype, or phenotype on thiabendazole PK/PD. |
| popPK | Tseng_2022 | irrelevant | 0 | 0 | The paper studies tetrabenazine in mice and reports no thiabendazole toxicokinetic parameters. |
| popPK | Upton_1991 | irrelevant | 0 | 0 | Thiabendazole is only listed as a medication affecting theophylline clearance; no thiabendazole kinetic values are reported. |
| PGx | Upton_1991 | not_relevant | 0 | 0 | Thiabendazole is listed as decreasing theophylline clearance; no genotype-related effect on thiabendazole PK or PD is reported. |
| popPK | Waller_1986 | irrelevant | 0 | 0 | Thiabendazole is tested for parasite resistance, but the reported pharmacokinetics concern levamisole in goats. |
| popPK | Wang_2009 | irrelevant | 0 | 0 | Thiabendazole is only mentioned as a CYP1A2 inhibitor; no quantitative toxicokinetic parameters are reported. |
| PGx | Wang_2009 | not_relevant | 0 | 0 | The text notes thiabendazole inhibits CYP1A2 but reports no genotype-related effect on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | Thiabendazole is not the subject, and no quantitative toxicokinetic values are reported. |
| popPK | Yoshida_1981 | irrelevant | 0 | 0 | The human case reports radiologic changes after treatment but no quantitative toxicokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bthiabendazole%5D&amp;body=Drug%3A%20thiabendazole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_thiabendazole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-05 21:22 UTC</sub>
