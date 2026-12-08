<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Cephalosporin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cephalosporin_Cojutti2023_reference&quot;,&quot;label&quot;:&quot;Cojutti_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cephalosporin/Cephalosporin_Cojutti2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# Cephalosporin

- **generic name:** Cephalosporin
- **T3DB:** [T3D3492](http://www.t3db.ca/toxins/T3D3492) · **DrugBank:** [DB01415](https://go.drugbank.com/drugs/DB01415) · **PubChem:** [CID 5282242](https://pubchem.ncbi.nlm.nih.gov/compound/5282242)
- **groups:** approved, investigational

## About

Ceftibuten is a third-generation cephalosporin antibiotic. It is an orally-administered agent. Cefalexin is used to treat acute bacterial exacerbations of chronic bronchitis (ABECB), acute bacterial otitis media, pharyngitis, and tonsilitis.

- **Category:** Drug, Synthetic Toxin
- **Route of exposure:** rapidly absorbed following oral administration.
- **Sources and uses:** Used to treat acute bacterial exacerbations of chronic bronchitis (ABECB), acute bacterial otitis media, pharyngitis, and tonsilitis. It is also indicated for pneumonia, infections of the urinary tract, enteritis and gastroenteritis. [Wikipedia]
- **Mechanism of toxicity:** Ceftibuten exerts its bactericidal action by binding to essential target proteins of the bacterial cell wall. This binding leads to inhibition of cell-wall synthesis.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3492">T3DB T3D3492</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 97519-39-6 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:3510">ChEBI 3510</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cephalosporin | parent | 410.419 | C15H14N4O6S2 | PubChem | [5282242](https://pubchem.ncbi.nlm.nih.gov/compound/5282242) | Harada_1976, Kawaguchi_2022 |

## Start here

> **Cojutti_2023_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> review reference. [Run it in the simulator](drugs/toxin_cephalosporin/Cephalosporin_Cojutti2023_reference.md?tab=Simulation) · [record](drugs/toxin_cephalosporin/Cephalosporin_Cojutti2023_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Cojutti_2023_reference](drugs/toxin_cephalosporin/Cephalosporin_Cojutti2023_reference.md) | ▶ model + simulator | 2-compartment, IV | 4 | Cojutti PG et al., Population Pharmacokinetic and Pharmaco…, Microorganisms (2023) | [10.3390/microorganisms11122964](https://doi.org/10.3390/microorganisms11122964) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.70).">human + animal</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Harada_1976_reference](drugs/toxin_cephalosporin/Cephalosporin_Harada1976_reference.md) | — | 1-compartment (no model) | 2 | Harada Y et al., Ceftezole, a new cephalosporin C deriva…, The Journal of antibiotics (1976) | [10.7164/antibiotics.29.1071](https://doi.org/10.7164/antibiotics.29.1071) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Kawaguchi_2022_reference](drugs/toxin_cephalosporin/Cephalosporin_Kawaguchi2022_reference.md) | — | 1-compartment (no model) | 0 | Kawaguchi N et al., Intrapulmonary Pharmacokinetic Modeling…, Journal of clinical pharmac… (2022) | [10.1002/jcph.1986](https://doi.org/10.1002/jcph.1986) |
| <span class="pk-rf" hidden data-species="dog" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Wang_2019_reference](drugs/toxin_cephalosporin/Cephalosporin_Wang2019_reference.md) | — | 2-compartment (no model) | 4 | Wang J et al., Pharmacokinetic Modeling of Ceftiofur S… (2019) | [10.20944/preprints201907.0322.v1](https://doi.org/10.20944/preprints201907.0322.v1) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Zhi_2018_reference](drugs/toxin_cephalosporin/Cephalosporin_Zhi2018_reference.md) | — | 2-compartment (no model) | 3 | Zhi LJ et al., Population pharmacokinetics and dosing…, Drug design, development an… (2018) | [10.2147/dddt.s160329](https://doi.org/10.2147/dddt.s160329) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cephalosporin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC15A1` inhibitor/substrate | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `SLC15A2` inhibitor, `SLC22A6` substrate, `SLC22A8` inhibitor/substrate | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-13 03:27 | 37:27 | 1/4/0 | 0/0/0 | 0/0/0 | 1,501,314/132,990 | ollama / glm-5.3-flash | 43 | 6/34 | 42/1 | 1 |

## Coverage

- **PubMed hits:** 138 matched, 133 returned
- **screened:** 39  ·  **relevant:** 39
- **records:** 5  ·  extracted 1  ·  needs review 0  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_30 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fritz_1987.pdf` | Fritz PE et al., Pharmacokinetics of cefazolin in guinea…, Laboratory animal science (1987) | popPK | 10 |  | [3695403](https://pubmed.ncbi.nlm.nih.gov/3695403) | Reports numeric PK parameters for cefazolin (a cephalosporin) measured directly in the study: half-life 0.5 h, Vd 0.5 l/kg, clearance 10.4 ml/min/kg, protein binding 85%. |
| `Larson_2019.pdf` | Larson KB et al., Ceftolozane-Tazobactam Population Pharm…, Antimicrobial agents and ch… (2019) | popPK | 10 | [10.1128/aac.02578-18](https://doi.org/10.1128/aac.02578-18) | [30962340](https://pubmed.ncbi.nlm.nih.gov/30962340) | A population PK model of the cephalosporin ceftolozane with clearance and distribution volumes is the substance's toxicokinetics, but the abstract only reports effects qualitatively; the numeric model parameter values (CL, V, rate constants) do not appear in the provided evidence. |
| `Li_2021.pdf` | Li X et al., Population pharmacokinetics-pharmacodyn…, European journal of pharmac… (2021) | popPK | 10 | [10.1016/j.ejps.2021.105868](https://doi.org/10.1016/j.ejps.2021.105868) | [33951483](https://pubmed.ncbi.nlm.nih.gov/33951483) | Population PK (one-compartment, clearance/_volume estimated via NONMEM) for ceftazidime, a cephalosporin, in neonates; full parameter values (CL, V) likely in tables not shown in evidence, though dosing details are present. |
| `Tsuji_1989.pdf` | Tsuji A et al., Age-related change in tissue-to-plasma…, Journal of pharmaceutical s… (1989) | popPK | 10 | [10.1002/jps.2600780705](https://doi.org/10.1002/jps.2600780705) | [2778652](https://pubmed.ncbi.nlm.nih.gov/2778652) | Rat study of cephalosporin cefazolin reporting quantitative tissue-to-plasma partition coefficients, Vdss, and protein binding; abstract gives qualitative trends but full numeric values may live in tables not shown. |
| `Wang_2020.pdf` | Wang YK et al., Optimal Dosing of Ceftriaxone in Infant…, Antimicrobial agents and ch… (2020) | popPK | 10 | [10.1128/aac.01412-20](https://doi.org/10.1128/aac.01412-20) | [32816735](https://pubmed.ncbi.nlm.nih.gov/32816735) | A population PK model with one-compartment clearance parameters for ceftriaxone was developed, but the numeric parameter values (CL, Vd) are not shown in the abstract/evidence provided. |
| `Weliky_1974.pdf` | Weliky I et al., Cephradine: absorption, excretion, and…, Antimicrobial agents and ch… (1974) | popPK | 10 | [10.1128/AAC.5.1.49](https://doi.org/10.1128/AAC.5.1.49) | [4840449](https://pubmed.ncbi.nlm.nih.gov/4840449) | Reports numeric kinetic parameters (half-life ~1 h, recovery %, tissue:plasma ratios) for cephradine directly in the abstract/methods. |
| `Granero_1998.pdf` | Granero L et al., Distribution of ceftazidime in rat tiss…, Biopharmaceutics & drug dis… (1998) | popPK | 9 | [10.1002/(sici)1099-081x(199810)19:7&lt;473::aid-bdd125&gt;3.0.co;2-m](https://doi.org/10.1002/(sici)1099-081x(199810)19:7<473::aid-bdd125>3.0.co;2-m) | [9818714](https://pubmed.ncbi.nlm.nih.gov/9818714) | Tissue-to-plasma partition coefficients and disposition kinetics of ceftazidime in rats are reported, but the abstract gives no numeric values, which likely reside in tables/figures not provided. |
| `Guay_1986.pdf` | Guay DR et al., Pharmacokinetics of cefixime (CL 284,63…, Antimicrobial agents and ch… (1986) | popPK | 9 | [10.1128/AAC.30.3.485](https://doi.org/10.1128/AAC.30.3.485) | [3777912](https://pubmed.ncbi.nlm.nih.gov/3777912) | Human pharmacokinetics of cefixime (a cephalosporin) with clearance, half-life and volume of distribution reported, but many numeric values are summarized only qualitatively in the abstract and may reside in tables not fully provided. |
| `Van_2013.pdf` | Van Wart SA et al., Population pharmacokinetics of ceftarol…, Journal of clinical pharmac… (2013) | popPK | 9 | [10.1002/jcph.153](https://doi.org/10.1002/jcph.153) | [23907740](https://pubmed.ncbi.nlm.nih.gov/23907740) | Population PK model of ceftaroline (a cephalosporin) with clearance, volumes, and compartments in humans; some numeric parameter values (r², doses) are present but full coefficient estimates may reside in tables not fully shown here. |
| `Yee_2013.pdf` | Yee SW et al., Reduced renal clearance of cefotaxime i…, Journal of pharmaceutical s… (2013) | popPK | 9 | [10.1002/jps.23581](https://doi.org/10.1002/jps.23581) | [23649425](https://pubmed.ncbi.nlm.nih.gov/23649425) | Quantitative Vmax, Km, and renal clearance values for cefotaxime (a cephalosporin) are present in both in vitro and human data. |
| `Zhou_2021.pdf` | Zhou J et al., Ceftaroline Dosage Optimized for Pediat…, Journal of clinical pharmac… (2021) | popPK | 9 | [10.1002/jcph.1944](https://doi.org/10.1002/jcph.1944) | [34329494](https://pubmed.ncbi.nlm.nih.gov/34329494) | A PBPK model of the cephalosporin ceftaroline with AUC and dosing simulations is reported, though full kinetic constants (clearance, volumes) may live in tables/figures not included. |
| `Chavan_2025.pdf` | Chavan R et al., Pharmacokinetics and Penetration of a N…, Microbial drug resistance (… (2025) | popPK | 8 | [10.1177/10766294251378228](https://doi.org/10.1177/10766294251378228) | [40931785](https://pubmed.ncbi.nlm.nih.gov/40931785) | PK of cefepime (a cephalosporin) in plasma and ELF of mice with ELF/plasma penetration ratios (0.42–0.43) in the evidence, but full parameter values (AUC, Cmax, half-life) appear to live in figures/tables not provided. |
| `Fukuda_1984.pdf` | Fukuda O et al., [Fundamental study on tissue distributi…, The Japanese journal of ant… (1984) | popPK | 8 |  | [6098737](https://pubmed.ncbi.nlm.nih.gov/6098737) | Reports a half-life (8.5 h) and tissue concentrations of ceftriaxone in humans, though detailed numbers may be in tables/figures not shown. |
| `Katsube_2017.pdf` | Katsube T et al., Pharmacokinetic/Pharmacodynamic Modelin…, Antimicrobial agents and ch… (2017) | popPK | 8 | [10.1128/aac.01381-16](https://doi.org/10.1128/aac.01381-16) | [27795374](https://pubmed.ncbi.nlm.nih.gov/27795374) | Population PK model and dosing simulations for cefiderocol (a cephalosporin) in humans are described, but specific numeric parameter values (CL, V, rate constants) depend on tables/figures not fully included beyond abstract summary values. |
| `Liu_2025.pdf` | Liu JR et al., Population pharmacokinetics and dosing…, The Journal of antimicrobia… (2025) | popPK | 8 | [10.1093/jac/dkaf363](https://doi.org/10.1093/jac/dkaf363) | [40985153](https://pubmed.ncbi.nlm.nih.gov/40985153) | Reports a population PK two-compartment model of cefoselis in the evidence, but full structural parameter values (CL, Vd, rate constants) are not shown in the excerpt. |
| `Melchers_2017.pdf` | Melchers MJ et al., Pharmacodynamics of Cefepime Combined w…, Antimicrobial agents and ch… (2017) | popPK | 8 | [10.1128/AAC.00267-17](https://doi.org/10.1128/AAC.00267-17) | [28630197](https://pubmed.ncbi.nlm.nih.gov/28630197) | Cefepime (a cephalosporin) PK parameters in mouse are reported numerically (half-life 0.33 h, Vd 0.73 L/kg, linear PK), directly in the abstract. |
| `Qasim_2026.pdf` | Qasim N et al., Physiologically Based Pharmacokinetic S…, Reviews on recent clinical… (2026) | popPK | 8 | [10.2174/0115748871433283260622042528](https://doi.org/10.2174/0115748871433283260622042528) | [42458947](https://pubmed.ncbi.nlm.nih.gov/42458947) | PBPK model of cefepime (a cephalosporin) in humans is directly relevant, but the evidence gives only a fit-quality summary (95% within 2-fold); actual parameters (clearance, half-life, concentrations) appear to live in figures/tables not provided. |
| `Riccobene_2016.pdf` | Riccobene TA et al., Penetration of Ceftaroline into the Epi…, Antimicrobial agents and ch… (2016) | popPK | 8 | [10.1128/aac.02755-15](https://doi.org/10.1128/aac.02755-15) | [27431215](https://pubmed.ncbi.nlm.nih.gov/27431215) | Human population PK model of ceftaroline (a cephalosporin) with ELF penetration ratio and model parameters; some numeric PK parameters may reside in figures/tables not fully shown. |
| `Shi_2018.pdf` | Shi ZR et al., Population Pharmacokinetics and Dosing…, Antimicrobial agents and ch… (2018) | popPK | 8 | [10.1128/aac.02486-17](https://doi.org/10.1128/aac.02486-17) | [29378703](https://pubmed.ncbi.nlm.nih.gov/29378703) | Population PK model of ceftazidime (a cephalosporin) in infants with clearance, covariates, and dosing optimization, but the actual numeric parameter estimates (CL, V) appear in results tables not shown in the evidence. |
| `Welling_1979.pdf` | Welling PG et al., Probenecid: an unexplained effect on ce…, British journal of clinical… (1979) | popPK | 8 | [10.1111/j.1365-2125.1979.tb01032.x](https://doi.org/10.1111/j.1365-2125.1979.tb01032.x) | [508557](https://pubmed.ncbi.nlm.nih.gov/508557) | The study investigates pharmacokinetics (serum levels, urinary excretion) of the cephalosporins cephradine and cefaclor, but no numeric values are present in the provided evidence. |
| `Zbib_2025.pdf` | Zbib F et al., Physiologically Based Pharmacokinetic M…, Clinical pharmacokinetics (2025) | popPK | 8 | [10.1007/s40262-024-01469-x](https://doi.org/10.1007/s40262-024-01469-x) | [39762592](https://pubmed.ncbi.nlm.nih.gov/39762592) | A whole-body PBPK model of cefotaxime (a cephalosporin) is the wanted form, but the numeric parameter values (clearances, partition coefficients, Vmax/Km) appear to live in the full text/tables not included in the provided evidence, only summary performance metrics are given. |
| `Craig_2008.pdf` | Craig WA et al., In vivo pharmacodynamics of ceftobiprol…, Antimicrobial agents and ch… (2008) | popPK | 7 | [10.1128/AAC.01273-07](https://doi.org/10.1128/AAC.01273-07) | [18676887](https://pubmed.ncbi.nlm.nih.gov/18676887) | Reports numeric PK parameters (AUC/dose 1.8–2.8, half-lives 0.29–0.51 h) for the cephalosporin ceftobiprole measured in mice with values in the abstract. |
| `Foresta_1977.pdf` | Foresta P et al., A new cephalosporin derivative (ST-21)…, Arzneimittel-Forschung (1977) | popPK | 7 |  | [577459](https://pubmed.ncbi.nlm.nih.gov/577459) | Tissue concentration-time profiles of cephalexin (released from ST-21) in rats and rabbits are kinetic data, but no numeric values appear in the provided evidence; they likely live in tables/figures not included. |
| `Lagneau_2005.pdf` | Lagneau F et al., Physiological modeling for indirect eva…, Journal of pharmacokinetics… (2005) | popPK | 7 | [10.1007/s10928-005-2101-0](https://doi.org/10.1007/s10928-005-2101-0) | [16175313](https://pubmed.ncbi.nlm.nih.gov/16175313) | A PBPK model of cefazolin (a cephalosporin) disposition in humans is reported, but the numeric parameter values appear to live in figures/model descriptions not included in the evidence. |
| `Matsumoto_1983.pdf` | Matsumoto K et al., Laboratory evaluation of cefmenoxime: a…, Chemotherapy (1983) | popPK | 7 | [10.1159/000238179](https://doi.org/10.1159/000238179) | [6301776](https://pubmed.ncbi.nlm.nih.gov/6301776) | Cefmenoxime pharmacokinetics are described (rat tissue distribution, human serum levels, urinary excretion), but the abstract only cites example concentrations; full numeric parameter values may remain in the paper body or tables not included. |
| `Andersson_1978.pdf` | Andersson KE, On the pharmacokinetics of cephalospori…, Scandinavian journal of inf… (1978) | popPK | 6 |  | [278145](https://pubmed.ncbi.nlm.nih.gov/278145) | A review of cephalosporin half-lives, volumes of distribution and protein binding, but the numeric values themselves do not appear in the evidence provided. |
| `Andes_2006.pdf` | Andes D et al., Pharmacodynamics of a new cephalosporin…, Antimicrobial agents and ch… (2006) | popPK | 6 | [10.1128/AAC.50.4.1376-1383.2006](https://doi.org/10.1128/AAC.50.4.1376-1383.2006) | [16569855](https://pubmed.ncbi.nlm.nih.gov/16569855) | PK-PD (serum levels, %T&gt;MIC) of the cephalosporin PPI-0903 measured in mice, but the underlying concentration-time data and PK parameters appear only in figures/tables not provided; only %T&gt;MIC static-effect values are in the text. |
| `Mrestani_2003.pdf` | Mrestani Y et al., In-vitro and in-vivo studies of cefpiro…, The Journal of pharmacy and… (2003) | popPK | 6 | [10.1211/0022357022214](https://doi.org/10.1211/0022357022214) | [14738584](https://pubmed.ncbi.nlm.nih.gov/14738584) | Pharmacokinetic parameters of cefpirom measured in rabbits, but the abstract gives no numeric values; numbers likely in the paper body/tables not shown here. |
| `Mrestani_2004.pdf` | Mrestani Y et al., Influence of enhancers on the absorptio…, The Journal of pharmacy and… (2004) | popPK | 6 | [10.1211/0022357023187](https://doi.org/10.1211/0022357023187) | [15099444](https://pubmed.ncbi.nlm.nih.gov/15099444) | Cefodizime PK after intraduodenal dosing in rabbits is the paper's subject, but the abstract gives only qualitative values (e.g., "extremely low" partition coefficient), so the numeric parameters appear to live in figures/tables not provided. |
| `Muller_2022.pdf` | Muller AE et al., Cefepime pharmacodynamic targets agains…, The Journal of antimicrobia… (2022) | popPK | 5 | [10.1093/jac/dkac349](https://doi.org/10.1093/jac/dkac349) | [36253951](https://pubmed.ncbi.nlm.nih.gov/36253951) | Cefepime (%fT&gt;MIC) exposure values are numerically present, but these are pharmacodynamic targets derived from exposure rather than explicit TK parameters like half-life or clearance. |

<sub>queue written 2026-11-13 03:10 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ambrose_2012 | irrelevant | 0 | 0 | Cephalosporin appears only as a comparator/resistance mention (cephalosporin-resistant pneumococci); the kinetic parameters belong to oritavancin, a different substance. |
| popPK | Ameji_2023 | irrelevant | 1 | 2 | An in silico docking/ADMET screening study of cephalosporin analogues; only predicted bioavailability scores and docking ΔG values, no measured toxicokinetic parameters, and cephalosporin (cefuroxime) is only a comparator, not the subject of real kinetic data. |
| popPK | Andersson_1978 | relevant | 6 | 3 | A review of cephalosporin half-lives, volumes of distribution and protein binding, but the numeric values themselves do not appear in the evidence provided. |
| popPK | Andes_2006 | relevant | 6 | 3 | PK-PD (serum levels, %T&gt;MIC) of the cephalosporin PPI-0903 measured in mice, but the underlying concentration-time data and PK parameters appear only in figures/tables not provided; only %T&gt;MIC static-effect values are in the text. |
| popPK | Awosile_2017 | irrelevant | 0 | 0 | This is a risk-assessment/dose-response study of ESC-resistant E. coli shedding in calves with no toxicokinetic parameters for the cephalosporin substance itself. |
| PGx | Das_2026 | not_relevant | 0 | 0 | Paper describes bacterial L-form transition and resistance mutations in Shigella, not a human/host pharmacogenomic effect on cephalosporin PK or PD parameters. |
| PGx | DuBois_2016 | not_relevant | 0 | 0 | Cephalosporin is only mentioned as prophylaxis; no pharmacogenomic effect on cephalosporin PK/PD is studied. |
| PGx | Erbasskaia_2014 | not_relevant | 4 | 3 | Reports antibiotic efficiency (%) by N-acetylation phenotype for cephalosporins, but no PK/PD parameter is quantified and the effect is efficacy outcome, not a fitted PK/PD effect. |
| popPK | Foresta_1977 | relevant | 7 | 3 | Tissue concentration-time profiles of cephalexin (released from ST-21) in rats and rabbits are kinetic data, but no numeric values appear in the provided evidence; they likely live in tables/figures not included. |
| PGx | Fretzayas_2011 | not_relevant | 3 | 2 | Only anecdotal case report of 3 children suggesting UGT1A1 polymorphism association with ceftriaxone-induced pseudolithiasis; no PK/PD parameter measured and no quantitative effect estimated. |
| popPK | Gastine_2021 | relevant | 5 | 2 | Population PK models for ceftriaxone, cefotaxime and ceftazidime in children are used and simulated, but the actual numeric PK parameters live in the underlying source publications and supplementary model code, not in this evidence; the article reports target attainment results only. |
| popPK | Hennessy_2021 | irrelevant | 0 | 0 | The kinetic parameters (population PK, clearance, volumes, levels) all belong to vancomycin; cephalosporins appear only as guideline comparators, with no cephalosporin parameters reported or in provided evidence. |
| PGx | Jubyda_2023 | not_relevant | 1 | 1 | Study reports bacterial genotypes and antibiotic resistance (MIC/disc diffusion) in V. cholerae, not host genetic effects on cephalosporin PK/PD parameters. |
| PGx | Kawakami_2015 | not_relevant | 0 | 0 | Cephalosporin appears only as a comparator group in a pharmacoepidemiologic tendon-disorder risk study; no gene variant effect on cephalosporin PK/PD is reported. |
| PGx | Kerremans_1985 | not_relevant | 3 | 3 | In vitro enzymology of TPMT/thiol methyltransferase metabolism of cephalosporin thiol metabolites; no genotype/phenotype effect on drug PK/PD in patients reported. |
| popPK | Kiatyingangsulee_2025 | irrelevant | 0 | 0 | This is a QMRA/exposure-risk study of Salmonella in pork; cephalosporin appears only as an antibiotic-resistance phenotype, with no toxicokinetic parameters of the substance itself. |
| PGx | Kocer_2023 | not_relevant | 2 | 3 | Microbial resistance mutations in bacterial tonB affecting susceptibility (MIC), not host pharmacogenomic effect on cephalosporin PK/PD parameters. |
| popPK | Lagneau_2005 | relevant | 7 | 2 | A PBPK model of cefazolin (a cephalosporin) disposition in humans is reported, but the numeric parameter values appear to live in figures/model descriptions not included in the evidence. |
| popPK | Larson_2019 | relevant | 10 | 3 | A population PK model of the cephalosporin ceftolozane with clearance and distribution volumes is the substance's toxicokinetics, but the abstract only reports effects qualitatively; the numeric model parameter values (CL, V, rate constants) do not appear in the provided evidence. |
| PGx | Li_2025 | not_relevant | 1 | 1 | Study examines USP25 knockout effects on gut microbiota and antibiotic resistance gene abundance in mice, not gene effects on cephalosporin PK/PD parameters. |
| PGx | Lin_2026 | not_relevant | 2 | 5 | Reports bacterial resistance genes predicting phenotypic resistance (presence/absence), not a pharmacogenomic effect on PK/PD parameters of cephalosporins. |
| PGx | Lippi_2014 | not_relevant | 0 | 0 | Paper discusses DOAC–antibiotic drug-drug interactions, not gene variants affecting cephalosporin PK/PD. |
| popPK | Lopez-Mercado_2024 | irrelevant | 0 | 0 | Cephalosporins (cefazolin, cefotaxime) appear only as antibacterial activity comparators via MIC; all ADMET/kinetic parameters belong to the synthesized naphthoquinones, not cephalosporin. |
| popPK | Matsumoto_1983 | relevant | 7 | 3 | Cefmenoxime pharmacokinetics are described (rat tissue distribution, human serum levels, urinary excretion), but the abstract only cites example concentrations; full numeric parameter values may remain in the paper body or tables not included. |
| PGx | McGregor_2009 | not_relevant | 3 | 3 | UGT1A1 genotyping was performed for irinotecan/oxaliplatin, not the cephalosporin, and no genotype effect on any cephalosporin PK/PD parameter is reported. |
| popPK | McGregor_2012 | irrelevant | 1 | 2 | Cefpodoxime acts only as a co-administered modulator; the reported kinetic parameters (SN-38 exposure) belong to irinotecan, not the cephalosporin. |
| popPK | Mezcord_2026 | irrelevant | 0 | 0 | In vitro microbiology study of cefiderocol MICs and bacterial receptor interactions with no toxicokinetic parameters of cephalosporin in humans or animals. |
| popPK | Mrestani_2000 | irrelevant | 2 | 1 | This is an analytical-methods paper measuring micelle–water partition/capacity factors for cephalosporins in vitro, with no toxicokinetic parameters and no numeric values presented in the evidence. |
| popPK | Mrestani_2003 | relevant | 6 | 4 | Pharmacokinetic parameters of cefpirom measured in rabbits, but the abstract gives no numeric values; numbers likely in the paper body/tables not shown here. |
| popPK | Mrestani_2004 | relevant | 6 | 3 | Cefodizime PK after intraduodenal dosing in rabbits is the paper's subject, but the abstract gives only qualitative values (e.g., "extremely low" partition coefficient), so the numeric parameters appear to live in figures/tables not provided. |
| popPK | Prabhakaran_1995 | irrelevant | 0 | 0 | In vitro microbiology study of mycobacterial beta-lactamase; cephalosporin (cefepime) is an antimicrobial agent with no kinetic parameters reported. |
| popPK | Qasim_2026 | relevant | 8 | 4 | PBPK model of cefepime (a cephalosporin) in humans is directly relevant, but the evidence gives only a fit-quality summary (95% within 2-fold); actual parameters (clearance, half-life, concentrations) appear to live in figures/tables not provided. |
| PGx | Qian_2026 | not_relevant | 0 | 0 | Bacterial resistance genotypes (ESBL) vs susceptibility, not host pharmacogenomic effects on cephalosporin PK/PD parameters. |
| popPK | Ramay_2025 | irrelevant | 0 | 0 | Cephalosporin appears only as the resistance class of colonizing bacteria, not as a substance with any kinetic parameters; this is an epidemiological colonization study. |
| PGx | Rodrigues_1995 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effect on cephalosporin PK/PD; paper describes engineered antibody-beta-lactamase fusion prodrug activation in vitro and mouse PK. |
| popPK | Sahasrabudhe_2026 | relevant | 9 | 4 | Population PK model for the cephalosporin ceftibuten with CL/F, Vc/F, Ktr parameters in healthy humans, but the actual numeric estimates appear only in tables/supplement not clearly provided in the excerpt. |
| popPK | Salter_2001 | irrelevant | 0 | 0 | Analytical detection assay for cephalosporin residues in milk; no toxicokinetic parameters of any kind. |
| PGx | Schuh_2026 | not_relevant | 2 | 4 | Case report of a suspected HLA-B*57:01–associated adverse reaction (agranulocytosis) to cefepime with no PK/PD parameter quantification or fitted effect size. |
| PGx | Tatarūnas_2012 | not_relevant | 2 | 6 | Pharmacogenomic effect (CYP2C9/VKORC1) is on warfarin dosing, not on cephalosporin PK/PD; cephalosporin is only a covariate in the warfarin model. |
| popPK | Vasseur_2014 | irrelevant | 1 | 1 | This is a cure/resistance outcome study in rats with only dosing regimens (5 and 50 mg/kg) and no kinetic parameters such as half-life, clearance, or concentration–time data for cefquinome. |
| PGx | Vollenweider_2024 | not_relevant | 3 | 4 | Reports gene variants (blaTEM-1, porin mutations) altering in-vitro IC50 of ceftazidime in bacteria, not a host pharmacogenomic effect on drug PK/PD parameters. |
| PGx | Vuppalanchi_2025 | not_relevant | 0 | 0 |  |
| PGx | Wang_2015 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype is examined; the paper reports PK of an engineered fusion protein in rats, not a pharmacogenomic effect on cephalosporin. |
| PGx | Wang_2025 | not_relevant | 3 | 4 | Reports experimentally evolved bacterial SNPs/mutations and phenotypic resistance shifts during CEF exposure, not a host gene variant/genotype effect on a PK or PD parameter of cephalosporin. |
| PGx | Watanabe_1992 | not_relevant | 0 | 0 | In-vitro pharmacodynamics of cefclidin vs beta-lactamase; no host gene variant/genotype effect on PK or PD reported. |
| popPK | Welling_1979 | relevant | 8 | 1 | The study investigates pharmacokinetics (serum levels, urinary excretion) of the cephalosporins cephradine and cefaclor, but no numeric values are present in the provided evidence. |
| popPK | Yang_1994 | irrelevant | 0 | 0 | This is chemical extraction/process engineering of cephalosporin C in broth; the partition coefficients are not toxicokinetic parameters in any organism. |
| PGx | Yang_2026 | not_relevant | 0 | 0 | Reports bacterial resistance gene associations with susceptibility phenotypes, not host pharmacogenomic effects on PK/PD parameters of cephalosporins. |
| popPK | Zbib_2025 | relevant | 8 | 3 | A whole-body PBPK model of cefotaxime (a cephalosporin) is the wanted form, but the numeric parameter values (clearances, partition coefficients, Vmax/Km) appear to live in the full text/tables not included in the provided evidence, only summary performance metrics are given. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | Cephalosporin is mentioned only as a resistance background of A. baumannii; the PBPK parameters concern rifampicin and colistin, a different substance. |
| PGx | Zhou_2014 | not_relevant | 1 | 5 | Engineered β-lactamase variant affects prodrug activation in ADEPT; not a host gene variant altering cephalosporin PK/PD. |
| PGx | de_2020 | not_relevant | 0 | 0 | Study reports ESC resistance gene epidemiology in equine commensal E. coli; no host gene variant effect on PK/PD parameters of cephalosporins. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcephalosporin%5D&amp;body=Drug%3A%20cephalosporin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cephalosporin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-13 03:11 UTC</sub>
