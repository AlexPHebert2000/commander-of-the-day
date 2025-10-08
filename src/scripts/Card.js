export class Card {
  constructor (scryfallCardObject) {
    this.name = scryfallCardObject.name;
    this.oracle_id = scryfallCardObject.oracle_id;
    this.image = scryfallCardObject.image_uris?.normal;
    this.type = scryfallCardObject.type_line.split(' — ')[0].split(' ').slice(-1)[0];
    this.cmc = scryfallCardObject.cmc;
  }

  getCardImage () {
    return this.image;
  }
}

export class DoubleFacedCard extends Card {
  constructor (scryfallCardObject) {
    super(scryfallCardObject);
    this.front = scryfallCardObject.card_faces[0].image_uris.normal
    this.back = scryfallCardObject.card_faces[1].image_uris.normal
  }

  getCardImage () {
    return this.front;
  }
}